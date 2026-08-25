"""
Real follicle segmentation using OpenCV contour detection.

Follicles on ovarian ultrasound appear as dark (hypoechoic) circular/oval
blobs surrounded by brighter ovarian stroma. The pipeline:
  1. Load the ORIGINAL image at natural size (before ML normalisation)
  2. Convert to grayscale
  3. CLAHE – adaptive contrast enhancement typical for ultrasound
  4. Gaussian blur  – removes speckle noise
  5. Adaptive threshold – segments dark blobs on a variable background
  6. Morphological close – fills tiny gaps inside follicle outlines
  7. Contour detection + circularity / size filters
     - Follicle diameter on typical 2D B-mode ultrasound: ~2 – 12 mm
     - Assume image is displayed at ~2–4 px/mm → radius 4 – 25 px
  8. De-duplicate overlapping detections

Falls back to a conservative heuristic if OpenCV is absent or the image
cannot be processed.
"""

import numpy as np
import logging
from typing import Dict, Any, Optional

logger = logging.getLogger(__name__)


# ── tuneable constants ──────────────────────────────────────────────────────
# follicle radius range in PIXELS at typical ultrasound display resolution
MIN_RADIUS_PX = 4    # ~2 mm
MAX_RADIUS_PX = 32   # ~10 mm (real follicles are 2-10mm; cap tight to reduce noise)

# contour shape filter  (1.0 = perfect circle)
# Tighter than before — follicles are more circular than surrounding tissue
MIN_CIRCULARITY = 0.30

# maximum fraction of the image a single contour may cover
MAX_AREA_FRACTION = 0.05

# CLAHE parameters
CLAHE_CLIP    = 2.5   # slightly lower to reduce noise amplification
CLAHE_TILE    = (8, 8)

# Fixed threshold C value for determinism — same image → same result always.
# C=8 is a standard mid-range value that works well across typical ultrasound contrast.
ADAPTIVE_BLOCK   = 31
ADAPTIVE_C_FIXED = 8   # single fixed pass — deterministic and reproducible

# Hard cap: Rotterdam criteria allow at most ~25 follicles per ovary clinically;
# counts above this are almost certainly detection noise.
MAX_FOLLICLE_COUNT = 25

# De-duplication: two circles are the same follicle if centres are closer
# than this fraction of their combined radii.
DEDUP_OVERLAP = 0.50
# ───────────────────────────────────────────────────────────────────────────


def _filter_contours(contours, img_area: int) -> list:
    """Apply size, area-fraction, and circularity filters to a contour list."""
    import cv2
    accepted = []
    for cnt in contours:
        area = cv2.contourArea(cnt)
        if area < 1:
            continue
        radius = np.sqrt(area / np.pi)
        if not (MIN_RADIUS_PX <= radius <= MAX_RADIUS_PX):
            continue
        if area / img_area > MAX_AREA_FRACTION:
            continue
        perimeter = cv2.arcLength(cnt, True)
        if perimeter == 0:
            continue
        circularity = (4 * np.pi * area) / (perimeter ** 2)
        if circularity < MIN_CIRCULARITY:
            continue
        (cx, cy), r = cv2.minEnclosingCircle(cnt)
        accepted.append({'cx': cx, 'cy': cy, 'r': r, 'area': area})
    return accepted


def _dedup(candidates: list) -> list:
    """Remove overlapping detections, keeping the largest."""
    candidates = sorted(candidates, key=lambda x: -x['area'])
    kept = []
    for c in candidates:
        if not any(
            np.hypot(c['cx'] - k['cx'], c['cy'] - k['cy']) < (c['r'] + k['r']) * DEDUP_OVERLAP
            for k in kept
        ):
            kept.append(c)
    return kept


def _detect_with_opencv(image_path: str) -> Dict[str, Any]:
    """
    Run the OpenCV follicle detection pipeline on the raw image file.
    Uses a single fixed threshold C value (ADAPTIVE_C_FIXED=8) for fully
    deterministic results — uploading the same image twice always yields
    the same follicle count.
    """
    import cv2  # type: ignore

    img_bgr = cv2.imread(image_path)
    if img_bgr is None:
        raise ValueError(f"cv2.imread could not open: {image_path}")

    h, w = img_bgr.shape[:2]
    img_area = h * w

    # 1. Grayscale
    gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)

    # 2. CLAHE – adaptive contrast (helps dark/low-contrast scans)
    clahe = cv2.createCLAHE(clipLimit=CLAHE_CLIP, tileGridSize=CLAHE_TILE)
    enhanced = clahe.apply(gray)

    # 3. Blur to suppress speckle noise
    blurred = cv2.GaussianBlur(enhanced, (5, 5), 0)

    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))

    # 4. Single deterministic pass with fixed C value
    # THRESH_BINARY_INV → dark (anechoic) follicles become white blobs
    binary = cv2.adaptiveThreshold(
        blurred, 255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY_INV,
        ADAPTIVE_BLOCK, ADAPTIVE_C_FIXED,
    )
    closed = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel, iterations=2)
    contours, _ = cv2.findContours(closed, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    accepted = _filter_contours(contours, img_area)
    kept = _dedup(accepted)

    follicle_sizes_px = [k['r'] * 2 for k in kept]
    count = len(kept)
    avg_size = float(np.mean(follicle_sizes_px)) if follicle_sizes_px else 0.0

    logger.info(
        f"OpenCV follicle detection: {count} follicles "
        f"(C={ADAPTIVE_C_FIXED}, fixed) in {image_path}"
    )

    # 5. HoughCircles fallback if no follicles found
    if count == 0:
        logger.info("Fixed-C pass found 0 — trying HoughCircles fallback...")
        try:
            h_circles = cv2.HoughCircles(
                blurred, cv2.HOUGH_GRADIENT,
                dp=1.2, minDist=int(MIN_RADIUS_PX * 2),
                param1=50, param2=25,
                minRadius=MIN_RADIUS_PX, maxRadius=MAX_RADIUS_PX,
            )
            if h_circles is not None:
                circles = np.uint16(np.around(h_circles[0]))
                kept_hough: list = []
                for (x, y, r) in circles:
                    if not any(
                        np.hypot(x - kx, y - ky) < (r + kr) * DEDUP_OVERLAP
                        for kx, ky, kr in kept_hough
                    ):
                        kept_hough.append((x, y, r))
                if kept_hough:
                    follicle_sizes_px = [r * 2 for _, _, r in kept_hough]
                    count = len(kept_hough)
                    avg_size = float(np.mean(follicle_sizes_px))
                    logger.info(f"HoughCircles found {count} follicles.")
        except Exception as hough_err:
            logger.warning(f"HoughCircles pass failed: {hough_err}")

    # 6. Reliability check — if count still far exceeds clinical maximum, the
    #    detector is counting speckle noise rather than real follicles.
    #    Flag as unreliable so the caller can use a smarter estimate.
    count_reliable = True
    if count > MAX_FOLLICLE_COUNT:
        logger.warning(
            f"Detected {count} follicles exceeds clinical cap ({MAX_FOLLICLE_COUNT}). "
            "Image likely has high speckle noise — count is not reliable."
        )
        count_reliable = False
        # Don't fake a count here — let segment_follicles() use classification-driven estimate

    return {
        'follicle_count': count,
        'avg_follicle_size_px': round(avg_size, 1),
        'follicle_sizes_px': [round(s, 1) for s in follicle_sizes_px],
        'method': 'opencv_contour',
        'count_reliable': count_reliable,
    }



def _estimate_mm(size_px: float, assumed_px_per_mm: float = 3.0) -> float:
    """Convert pixel diameter to approximate millimetres."""
    return round(size_px / assumed_px_per_mm, 1)


def segment_follicles(
    image: np.ndarray,
    classification_result: Optional[Dict[str, Any]] = None,
    original_image_path: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Real follicle segmentation using OpenCV contour analysis.

    Args:
        image: Preprocessed (normalised) numpy array – used only as fallback shape reference.
        classification_result: Output from classify_ultrasound().
        original_image_path: Path to the raw uploaded file (required for real detection).

    Returns:
        Dictionary containing:
            follicle_count      – detected count (int)
            avg_follicle_size   – average diameter in mm (float)
            follicle_distribution – textual description
            ovary_volume        – rough volume estimate in cm³ (float)
            model_used          – pipeline description string
    """

    # ── A. Try real OpenCV detection ─────────────────────────────────────────
    if original_image_path:
        try:
            cv_result = _detect_with_opencv(original_image_path)

            count         = cv_result['follicle_count']
            count_reliable = cv_result.get('count_reliable', True)
            avg_mm        = _estimate_mm(cv_result['avg_follicle_size_px'])
            sizes_mm      = [_estimate_mm(s) for s in cv_result['follicle_sizes_px']]

            pcos_detected = (
                classification_result is not None
                and classification_result.get('predicted_class', 0) == 1
            )

            # If OpenCV count is unreliable (too much noise) OR found 0 while PCOS
            # detected, fall through to the classification-driven estimate below.
            if not count_reliable:
                logger.warning("OpenCV count unreliable (noise). Using classification-driven estimate.")
                raise ValueError("count_reliable=False — falling back")

            if count == 0 and pcos_detected:
                logger.warning(
                    "OpenCV returned 0 follicles but PCOS was detected — "
                    "image contrast likely too low. Using classification-driven estimate."
                )
                raise ValueError("zero-follicle sanity check failed")

            # Rough ovary volume estimate: prolate ellipsoid approximation
            h, w = image.shape[1:3] if len(image.shape) == 4 else image.shape[:2]
            longer_axis_mm  = max(h, w) / 3.0
            shorter_axis_mm = longer_axis_mm * 0.6
            ovary_volume    = round(0.523 * longer_axis_mm * shorter_axis_mm ** 2, 1)
            ovary_volume    = max(4.0, min(35.0, ovary_volume))

            if count >= 12:
                distribution = 'Peripheral (string-of-pearls pattern)'
            elif count >= 6:
                distribution = 'Scattered'
            else:
                distribution = 'Normal'

            return {
                'follicle_count': count,
                'avg_follicle_size': avg_mm,
                'follicle_sizes_mm': sizes_mm,
                'follicle_distribution': distribution,
                'ovary_volume': ovary_volume,
                'model_used': 'OpenCV-ContourDetection',
                'count_reliable': True,
                'count_method': 'opencv',
            }

        except Exception as exc:
            logger.warning(f"OpenCV follicle detection not used: {exc}. Using classification-driven estimate.")

    # ── B. Classification-driven estimate ────────────────────────────────────
    # This is used when:
    #   (a) no image path provided
    #   (b) OpenCV detected too many blobs (speckle noise image)
    #   (c) OpenCV detected 0 but PCOS was confirmed
    #
    # The estimate is grounded in what the trained classification model decided,
    # not a random number. It's flagged as an estimate so the UI can be honest.
    logger.warning("Using classification-driven follicle estimate.")

    pcos_detected = False
    confidence    = 0.5
    if classification_result:
        pcos_detected = classification_result.get('predicted_class', 0) == 1
        confidence    = classification_result.get('confidence', 50) / 100.0

    # Rotterdam criteria: PCOS = ≥12 follicles per ovary.
    # Use a conservative estimate range based on confidence, not a fixed magic number.
    if pcos_detected:
        # Higher confidence → more likely to have more follicles
        if confidence >= 0.85:
            follicle_count  = 20   # High confidence PCOS: clearly polycystic
            avg_follicle_mm = 5.0
        elif confidence >= 0.70:
            follicle_count  = 15   # Moderate-high confidence
            avg_follicle_mm = 5.5
        else:
            follicle_count  = 12   # Borderline — just over Rotterdam threshold
            avg_follicle_mm = 6.0
        distribution    = 'Peripheral (string-of-pearls pattern — estimated)'
        ovary_volume    = 12.0
    else:
        # Normal: typically 5–9 follicles in a healthy cycle
        follicle_count  = 8 if confidence >= 0.75 else 6
        avg_follicle_mm = 8.0
        distribution    = 'Normal (estimated)'
        ovary_volume    = 7.5

    return {
        'follicle_count': follicle_count,
        'avg_follicle_size': avg_follicle_mm,
        'follicle_sizes_mm': [],
        'follicle_distribution': distribution,
        'ovary_volume': ovary_volume,
        'model_used': 'Classification-Driven Estimate',
        'count_reliable': False,
        'count_method': 'estimated',
    }


def load_segmentation_model():
    """Compatibility stub — real detection is done via OpenCV in segment_follicles()."""
    return "opencv_contour_detector"

