"""Grad-CAM utilities for ultrasound classification explainability."""

from __future__ import annotations

import base64
from dataclasses import dataclass
from typing import Optional

import cv2
import numpy as np
import tensorflow as tf
from tensorflow.keras import Model


@dataclass
class GradCAMResult:
    heatmap: np.ndarray
    overlay: np.ndarray
    heatmap_data_url: str
    overlay_data_url: str
    layer_name: str


class GradCAMExplainer:
    """Generate Grad-CAM overlays for a loaded Keras model."""

    binary_threshold = 0.7

    def __init__(self, model: tf.keras.Model, layer_name: Optional[str] = None):
        self.model = model
        self.layer_name = layer_name or self._find_target_layer_name()
        self.grad_model = self._build_grad_model()

    def _iter_layers(self, layer: tf.keras.layers.Layer):
        yield layer
        if hasattr(layer, "layers"):
            for nested_layer in layer.layers:
                yield from self._iter_layers(nested_layer)

    def _find_target_layer_name(self) -> str:
        preferred_patterns = (
            "top_conv",
            "block7a_expand_conv",
            "block7a_project_conv",
            "block6a_expand_conv",
            "conv5_block3_out",
            "mixed10",
            "block_16_project",
            "block_16_depthwise",
            "conv",
        )

        candidate_layers = []
        for layer in self._iter_layers(self.model):
            layer_output = getattr(layer, "output", None)
            layer_shape = getattr(layer_output, "shape", None)
            rank = getattr(layer_shape, "rank", None)
            if rank is None and layer_shape is not None:
                try:
                    rank = len(layer_shape)
                except TypeError:
                    rank = None
            if rank is not None and rank >= 4:
                candidate_layers.append(layer)

        for pattern in preferred_patterns:
            for layer in reversed(candidate_layers):
                if pattern in layer.name.lower():
                    return layer.name

        for layer in reversed(candidate_layers):
            if "conv" in layer.name.lower() or "activation" in layer.name.lower():
                return layer.name

        return candidate_layers[-1].name if candidate_layers else self.model.layers[-1].name

    def _get_layer_by_name(self, layer_name: str):
        for layer in self._iter_layers(self.model):
            if layer.name == layer_name:
                return layer
        raise ValueError(f"Grad-CAM layer not found: {layer_name}")

    def _build_grad_model(self) -> Model:
        target_layer = self._get_layer_by_name(self.layer_name)
        return Model(inputs=self.model.inputs, outputs=[target_layer.output, self.model.output])

    @staticmethod
    def _ensure_batch(image: np.ndarray) -> np.ndarray:
        return np.expand_dims(image, axis=0) if image.ndim == 3 else image

    @staticmethod
    def _load_original_image(original_image_path: Optional[str], fallback_image: np.ndarray) -> np.ndarray:
        if original_image_path:
            original_bgr = cv2.imread(original_image_path)
            if original_bgr is not None:
                return cv2.cvtColor(original_bgr, cv2.COLOR_BGR2RGB)
            try:
                from PIL import Image
                with Image.open(original_image_path) as pil_img:
                    return np.array(pil_img.convert("RGB"), dtype=np.uint8)
            except Exception:
                pass

        image = fallback_image
        if image.ndim == 4:
            image = image[0]

        if image.dtype.kind in "fc" and (image.min() < -0.5 or image.max() > 1.5):
            mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
            std = np.array([0.229, 0.224, 0.225], dtype=np.float32)
            image = (image * std) + mean

        image = np.clip(image, 0.0, 1.0)
        return (image * 255).astype(np.uint8)

    @staticmethod
    def _image_to_data_url(image: np.ndarray) -> str:
        success, buffer = cv2.imencode(".png", cv2.cvtColor(image, cv2.COLOR_RGB2BGR))
        if not success:
            raise ValueError("Failed to encode Grad-CAM image")
        encoded = base64.b64encode(buffer.tobytes()).decode("ascii")
        return f"data:image/png;base64,{encoded}"

    @classmethod
    def _build_result_from_heatmap(
        cls,
        heatmap: np.ndarray,
        image_batch: np.ndarray,
        original_image_path: Optional[str],
        alpha: float,
        layer_name: str,
    ) -> GradCAMResult:
        heatmap = np.nan_to_num(heatmap.astype(np.float32), nan=0.0, posinf=0.0, neginf=0.0)
        max_value = float(np.max(heatmap))
        if max_value > 1e-8:
            heatmap = heatmap / max_value
        heatmap = np.clip(heatmap, 0.0, 1.0)

        original_image = cls._load_original_image(original_image_path, image_batch)
        original_height, original_width = original_image.shape[:2]
        heatmap_resized = cv2.resize(
            heatmap,
            (original_width, original_height),
            interpolation=cv2.INTER_CUBIC,
        )
        heatmap_resized = np.clip(heatmap_resized, 0.0, 1.0)

        heatmap_colored = cv2.applyColorMap(np.uint8(255 * heatmap_resized), cv2.COLORMAP_JET)
        heatmap_colored = cv2.cvtColor(heatmap_colored, cv2.COLOR_BGR2RGB)

        overlay = cv2.addWeighted(original_image, 1.0 - alpha, heatmap_colored, alpha, 0)

        return GradCAMResult(
            heatmap=heatmap_resized,
            overlay=overlay,
            heatmap_data_url=cls._image_to_data_url(heatmap_colored),
            overlay_data_url=cls._image_to_data_url(overlay),
            layer_name=layer_name,
        )

    def generate(
        self,
        image: np.ndarray,
        original_image_path: Optional[str] = None,
        alpha: float = 0.50,
        class_idx: Optional[int] = None,
    ) -> GradCAMResult:
        image_batch = self._ensure_batch(image)
        image_tensor = tf.cast(image_batch, tf.float32)

        # Canonical Grad-CAM: compute d(loss)/d(conv_outputs).
        # Watch image_tensor BEFORE calling grad_model so gradients are always
        # tracked through conv_outputs even if intermediate layers are frozen.
        with tf.GradientTape() as tape:
            tape.watch(image_tensor)
            conv_outputs, predictions = self.grad_model(image_tensor, training=False)

            # Determine which class score to back-propagate
            if predictions.shape[-1] == 1:
                if class_idx is None:
                    class_idx = int(predictions[0, 0] >= self.binary_threshold)
                loss = predictions[:, 0] if class_idx == 1 else 1.0 - predictions[:, 0]
            else:
                if class_idx is None:
                    class_idx = int(tf.argmax(predictions[0]).numpy())
                loss = predictions[:, class_idx]

        # Compute gradients of loss w.r.t. the conv feature maps
        grads = tape.gradient(loss, conv_outputs)

        if grads is None:
            raise ValueError(
                "Grad-CAM: tape.gradient returned None — the conv layer output "
                "is not connected to the loss. Try a different target layer."
            )

        if grads.shape.rank is None or grads.shape.rank < 2:
            raise ValueError("Grad-CAM requires a spatial feature map tensor")

        # Global average pool over batch + spatial dims → per-channel importance weights
        # grads shape: (1, H, W, C)  →  pooled_grads shape: (C,)
        reduce_axes = tuple(range(grads.shape.rank - 1))
        pooled_grads = tf.reduce_mean(grads, axis=reduce_axes)

        # Weighted sum of feature maps → heatmap
        conv_outputs = conv_outputs[0]   # drop batch dim → (H, W, C)
        heatmap = tf.reduce_sum(tf.multiply(pooled_grads, conv_outputs), axis=-1)
        heatmap = tf.maximum(heatmap, 0)  # ReLU

        max_value = tf.reduce_max(heatmap)
        heatmap = heatmap / tf.maximum(max_value, tf.keras.backend.epsilon())
        heatmap = heatmap.numpy()

        return self._build_result_from_heatmap(
            heatmap=heatmap,
            image_batch=image_batch,
            original_image_path=original_image_path,
            alpha=alpha,
            layer_name=self.layer_name,
        )


class TFLiteOcclusionExplainer:
    """
    Lightweight, zero-extra-RAM attention heatmap generator backed by an
    already-loaded TFLite Interpreter via occlusion sensitivity.

    Used automatically as a fallback when the full Keras (.h5) model is not
    available (e.g. Render free-tier deployments where only the 21 MB TFLite
    model is present).
    """

    def __init__(self, interpreter: tf.lite.Interpreter, grid_size: int = 4):
        self.interpreter = interpreter
        self.grid_size = max(2, grid_size)
        self.layer_name = "tflite_occlusion"

    def _predict_score(self, input_batch: np.ndarray, class_idx: int) -> float:
        input_details = self.interpreter.get_input_details()
        output_details = self.interpreter.get_output_details()
        self.interpreter.set_tensor(input_details[0]["index"], input_batch.astype(np.float32))
        self.interpreter.invoke()
        pred = float(self.interpreter.get_tensor(output_details[0]["index"])[0][0])
        return pred if class_idx == 1 else (1.0 - pred)

    def generate(
        self,
        image: np.ndarray,
        original_image_path: Optional[str] = None,
        alpha: float = 0.50,
        class_idx: int = 1,
        base_pred: Optional[float] = None,
    ) -> GradCAMResult:
        image_batch = GradCAMExplainer._ensure_batch(image).astype(np.float32)
        _, height, width, _ = image_batch.shape

        if base_pred is not None:
            base_score = float(base_pred) if class_idx == 1 else (1.0 - float(base_pred))
        else:
            base_score = self._predict_score(image_batch, class_idx)

        # Neutral occlusion fill value (per-channel mean of the input scan)
        fill_value = np.mean(image_batch[0], axis=(0, 1), keepdims=True)

        g = self.grid_size
        cell_h = height / g
        cell_w = width / g
        # Slightly larger patches (overlap) produce smoother spatial attribution
        pad_h = int(cell_h * 0.25)
        pad_w = int(cell_w * 0.25)

        signed_map = np.zeros((g, g), dtype=np.float32)
        abs_map = np.zeros((g, g), dtype=np.float32)

        for row in range(g):
            y1 = max(0, int(row * cell_h) - pad_h)
            y2 = min(height, int((row + 1) * cell_h) + pad_h)
            for col in range(g):
                x1 = max(0, int(col * cell_w) - pad_w)
                x2 = min(width, int((col + 1) * cell_w) + pad_w)

                occluded = image_batch.copy()
                occluded[0, y1:y2, x1:x2, :] = fill_value
                occ_score = self._predict_score(occluded, class_idx)

                drop = base_score - occ_score
                signed_map[row, col] = max(0.0, drop)
                abs_map[row, col] = abs(drop)

        heatmap = signed_map if float(np.max(signed_map)) > 1e-6 else abs_map
        # Smooth coarse grid slightly before bicubic resize
        heatmap_smooth = cv2.resize(heatmap, (32, 32), interpolation=cv2.INTER_CUBIC)
        heatmap_smooth = cv2.GaussianBlur(heatmap_smooth, (7, 7), 0)

        return GradCAMExplainer._build_result_from_heatmap(
            heatmap=heatmap_smooth,
            image_batch=image_batch,
            original_image_path=original_image_path,
            alpha=alpha,
            layer_name=self.layer_name,
        )