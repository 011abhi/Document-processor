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
    global reader
    if reader is None:
        reader = easyocr.Reader(['en'], gpu=False)
    return reader


def run_tesseract(image: np.ndarray) -> OCRResult: #run tesseract on the preprocessed image and retrurns the exact text 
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


def run_paddleocr(image: np.ndarray) -> OCRResult:
    from paddleocr import PaddleOCR
    ocr = PaddleOCR(use_angle_cls=True, lang='en', show_log=False)
    results = ocr.ocr(image, cls=True)

    words = []
    confidences = []

    for line in results[0]:
        text = line[1][0]
        confidence = line[1][1]
        if text.strip():
            words.append(text)
            confidences.append(confidence)

    text = ' '.join(words)
    avg_confidence = sum(confidences) / len(confidences) if confidences else 0.0

    return OCRResult(
        text=text,
        confidence=avg_confidence,
        engine_used="paddleocr"
    )

def ensemble_ocr(image: np.ndarray) -> OCRResult: #runs both ttessearct and the ocr and compare them 
    tesseract_result = run_tesseract(image)
    paddleocr_result = run_paddleocr(image)

    if tesseract_result.confidence >= paddleocr_result.confidence:
        best_result = tesseract_result
    else:
        best_result = paddleocr_result

    return best_result


def needs_vision_fallback(result: OCRResult) -> bool:
    return result.confidence < CONFIDENCE_THRESHOLD