"""
ocr_engine.py
Runs dual-engine OCR using Tesseract and EasyOCR.
Compares confidence scores and returns the best result.
Falls back to vision model when confidence is too low.
"""
import pytesseract
import easyocr
import numpy as np
from PIL import Image
from dataclasses import dataclass


@dataclass
class OCRResult:
    text: str
    confidence: float
    engine_used: str


CONFIDENCE_THRESHOLD = 0.6
reader = None


def get_easyocr_reader() -> easyocr.Reader:
    """
    Returns a shared EasyOCR reader instance.
    We create it once and reuse it — loading takes several seconds.
    """
    global reader
    if reader is None:
        reader = easyocr.Reader(['en'], gpu=False)
    return reader


def run_tesseract(image: np.ndarray) -> OCRResult:
    """
    Run Tesseract OCR on a preprocessed image.
    Returns extracted text and average confidence score.
    """
    pil_image = Image.fromarray(image)

    data = pytesseract.image_to_data(
        pil_image,
        output_type=pytesseract.Output.DICT
    )

    words = []
    confidences = []

    for i, word in enumerate(data['text']):
        conf = int(data['conf'][i])
        if conf > 0 and word.strip():
            words.append(word)
            confidences.append(conf / 100.0)

    text = ' '.join(words)
    avg_confidence = sum(confidences) / len(confidences) if confidences else 0.0

    return OCRResult(
        text=text,
        confidence=avg_confidence,
        engine_used="tesseract"
    )


def run_easyocr(image: np.ndarray) -> OCRResult:
    """
    Run EasyOCR on a preprocessed image.
    Returns extracted text and average confidence score.
    """
    ocr_reader = get_easyocr_reader()
    results = ocr_reader.readtext(image)

    words = []
    confidences = []

    for (_, text, confidence) in results:
        if text.strip():
            words.append(text)
            confidences.append(confidence)

    text = ' '.join(words)
    avg_confidence = sum(confidences) / len(confidences) if confidences else 0.0

    return OCRResult(
        text=text,
        confidence=avg_confidence,
        engine_used="easyocr"
    )


def ensemble_ocr(image: np.ndarray) -> OCRResult:
    """
    Run both Tesseract and EasyOCR.
    Return whichever result has higher confidence.
    If both are below CONFIDENCE_THRESHOLD, flag for vision fallback.
    """
    tesseract_result = run_tesseract(image)
    easyocr_result = run_easyocr(image)

    if tesseract_result.confidence >= easyocr_result.confidence:
        best_result = tesseract_result
    else:
        best_result = easyocr_result

    return best_result


def needs_vision_fallback(result: OCRResult) -> bool:
    """
    Returns True if OCR confidence is too low and we need
    to send the image to a vision model instead.
    """
    return result.confidence < CONFIDENCE_THRESHOLD