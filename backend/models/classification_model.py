import numpy as np
from typing import Dict, Any, Optional
from pathlib import Path
import os
import random
import threading

from .gradcam_utils import GradCAMExplainer, TFLiteOcclusionExplainer

# TFLite model for fast inference
MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'models', 'pcod_training', 'outputs', 'checkpoints', 'best_model_phase3.tflite')
# Full Keras (.h5) model for Grad-CAM (requires gradients, TFLite cannot do this)
H5_MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'models', 'pcod_training', 'outputs', 'checkpoints', 'best_model_phase3.h5')

# Global variable to store loaded model
_loaded_model = None
_loaded_explainer = None
_loaded_keras_model = None  # Full Keras model used only for Grad-CAM
_tflite_lock = threading.Lock()
CLASSIFICATION_THRESHOLD = 0.7

def _download_model_from_hf(model_path: Path) -> bool:
    """
    Try to download the PCOS model from Hugging Face Hub.
    Requires the HF_MODEL_REPO env var to be set, e.g. 'ridmii/ovacare-model'.
    Returns True if the download succeeded, False otherwise.
    """
    hf_repo = os.getenv('HF_MODEL_REPO', '').strip()
    if not hf_repo:
        return False
    try:
        from huggingface_hub import hf_hub_download  # type: ignore
        print(f"[ModelLoader] Downloading model from HF Hub: {hf_repo} ...")
        model_path.parent.mkdir(parents=True, exist_ok=True)
        downloaded = hf_hub_download(
            repo_id=hf_repo,
            filename='best_model_phase3.tflite',
            local_dir=str(model_path.parent),
        )
        # hf_hub_download may place the file in a cache subdir — copy if needed
        downloaded_path = Path(downloaded)
        if downloaded_path != model_path:
            import shutil
            shutil.copy(downloaded_path, model_path)
        print(f"[ModelLoader] Model downloaded to: {model_path}")
        return True
    except Exception as exc:
        print(f"[ModelLoader] HF Hub download failed: {exc}")
        return False


def load_classification_model():
    """Load or mock the trained PCOS classification model."""
    global _loaded_model
    
    if _loaded_model is None:
        try:
            model_path = Path(MODEL_PATH)

            # If the model file is missing, attempt to fetch it from HF Hub
            # (used in cloud deployments where .h5 files are not in git).
            if not model_path.exists():
                _download_model_from_hf(model_path)

            if not model_path.exists():
                # Use a mock model for development
                print(f"Model not found at: {model_path}")
                print("Using mock classification model for development")
                _loaded_model = "mock_model"
                return _loaded_model
            else:
                # Will load tflite model if available
                try:
                    Interpreter = None
                    for mod_name, attr_name in (
                        ("ai_edge_litert.interpreter", "Interpreter"),
                        ("tflite_runtime.interpreter", "Interpreter"),
                    ):
                        try:
                            mod = __import__(mod_name, fromlist=[attr_name])
                            Interpreter = getattr(mod, attr_name)
                            break
                        except ImportError:
                            continue
                    if Interpreter is None:
                        import tensorflow as tf
                        Interpreter = tf.lite.Interpreter

                    print(f"Loading PCOS TFLite model from: {model_path}")
                    # Load the TFLite model and allocate tensors
                    num_threads = min(4, os.cpu_count() or 1)
                    try:
                        _loaded_model = Interpreter(
                            model_path=str(model_path),
                            num_threads=num_threads,
                        )
                    except TypeError:
                        _loaded_model = Interpreter(model_path=str(model_path))
                    _loaded_model.allocate_tensors()
                    print("PCOS TFLite model loaded successfully!")
                    return _loaded_model
                except ImportError:
                    print("TFLite runtime not available - using mock model")
                    _loaded_model = "mock_model"
                    return _loaded_model
            
        except Exception as e:
            print(f"Error loading PCOS model: {e}")
            print("Falling back to mock predictions")
            _loaded_model = "mock_model"
            return _loaded_model
    
    return _loaded_model



def load_gradcam_explainer() -> Optional[GradCAMExplainer]:
    """
    Load a Grad-CAM explainer backed by the full Keras (.h5) model.
    TFLite doesn't support gradient computation, so we keep the .h5 model
    loaded separately just for visualisation.  It is cached globally so it
    is only loaded once.
    """
    global _loaded_keras_model, _loaded_explainer

    if _loaded_explainer is not None:
        return _loaded_explainer

    h5_path = Path(H5_MODEL_PATH)
    if not h5_path.exists():
        print(f"[GradCAM] .h5 model not found at {h5_path} — Grad-CAM disabled.")
        return None

    try:
        import tensorflow as tf
        print(f"[GradCAM] Loading Keras model for Grad-CAM from: {h5_path}")
        _loaded_keras_model = tf.keras.models.load_model(str(h5_path), compile=False)
        _loaded_explainer = GradCAMExplainer(_loaded_keras_model)
        print(f"[GradCAM] Explainer ready — target layer: {_loaded_explainer.layer_name}")
        return _loaded_explainer
    except Exception as exc:
        print(f"[GradCAM] Failed to load Keras model for Grad-CAM: {exc}")
        return None

def classify_ultrasound(image: np.ndarray, original_image_path: Optional[str] = None) -> Dict[str, Any]:
    """
    Classify ultrasound image for PCOS detection.
    
    Args:
        image: Preprocessed ultrasound image
        
    Returns:
        Dictionary containing classification results
    """
    try:
        # Load model
        model = load_classification_model()
        
        if model == "mock_model" or model is None:
            # Return mock classification
            return _mock_classification()
        
        print(f"Input image shape: {image.shape}")
        
        # Make prediction using TFLite (guarded by lock for thread safety)
        with _tflite_lock:
            input_details = model.get_input_details()
            output_details = model.get_output_details()

            # Ensure image is float32
            input_data = image.astype(np.float32)
            model.set_tensor(input_details[0]['index'], input_data)

            # Run inference
            model.invoke()

            prediction = model.get_tensor(output_details[0]['index'])
        pred_value = float(prediction[0][0])
        
        # Convert to classification result
        predicted_class = 1 if pred_value >= CLASSIFICATION_THRESHOLD else 0
        confidence = pred_value if predicted_class == 1 else (1 - pred_value)
        
        # Determine diagnosis and severity
        if predicted_class == 1:  # PCOS detected
            diagnosis = "PCOS Detected"
            
            if confidence > 0.8:
                severity = "Severe"
            elif confidence > 0.6:
                severity = "Moderate"
            else:
                severity = "Mild"
        else:  # Normal
            diagnosis = "Normal Ovarian Structure"
            severity = "Mild"
        
        result = {
            'diagnosis': diagnosis,
            'confidence': round(float(confidence * 100), 1),
            'severity': severity,
            'predicted_class': predicted_class,
            'model_used': 'EfficientNetB4_Phase3_Trained'
        }

        visualization = None
        explainer = load_gradcam_explainer()
        if explainer is not None:
            try:
                gradcam = explainer.generate(
                    image,
                    original_image_path=original_image_path,
                    class_idx=predicted_class,
                )
                visualization = {
                    'layerName': gradcam.layer_name,
                    'heatmapImageDataUrl': gradcam.heatmap_data_url,
                    'overlayImageDataUrl': gradcam.overlay_data_url,
                }
            except Exception as gradcam_error:
                print(f"[GradCAM] Keras Grad-CAM failed: {gradcam_error}")

        # Fallback to TFLite occlusion sensitivity when .h5 is unavailable
        # (e.g. Render free-tier deployment) or Keras Grad-CAM fails.
        if visualization is None:
            try:
                print("[GradCAM] Using TFLite occlusion sensitivity fallback...")
                with _tflite_lock:
                    tflite_explainer = TFLiteOcclusionExplainer(model, grid_size=4)
                    gradcam = tflite_explainer.generate(
                        image,
                        original_image_path=original_image_path,
                        class_idx=predicted_class,
                        base_pred=pred_value,
                    )
                visualization = {
                    'layerName': gradcam.layer_name,
                    'heatmapImageDataUrl': gradcam.heatmap_data_url,
                    'overlayImageDataUrl': gradcam.overlay_data_url,
                }
            except Exception as fallback_error:
                print(f"[GradCAM] TFLite occlusion fallback failed: {fallback_error}")
                visualization = None

        result['visualization'] = visualization

        return result
        
    except Exception as e:
        print(f"Classification error: {e}")
        return {
            'diagnosis': 'Analysis Failed',
            'confidence': 0.0,
            'severity': 'Mild',
            'error': str(e),
            'model_used': 'Error',
            'visualization': None,
        }

def _mock_classification() -> Dict[str, Any]:
    """Mock classification for when model is not available."""
    confidence = random.uniform(65, 85)
    diagnosis = "Normal Ovarian Structure" if random.random() > 0.4 else "PCOS Detected"
    
    return {
        'diagnosis': diagnosis,
        'confidence': round(confidence, 1),
        'severity': 'Mild' if diagnosis == "Normal Ovarian Structure" else 'Moderate',
        'model_used': 'Mock/Development',
        'visualization': None,
    }

# NOTE: Model is loaded lazily on first classify_ultrasound() call.
# Do NOT call load_classification_model() here — TensorFlow uses ~400 MB of
# RAM which exceeds Render's free-tier limit if loaded at startup.
