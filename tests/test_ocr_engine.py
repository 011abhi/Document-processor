"""
Tests for ocr_engine.py
"""
import numpy as np
from ocr.ocr_engine import OCRResult, needs_vision_fallback


def test_needs_vision_fallback_returns_true_for_low_confidence():
    result = OCRResult(text="hello", confidence=0.4, engine_used="tesseract")
    assert needs_vision_fallback(result) is True


def test_needs_vision_fallback_returns_false_for_high_confidence():
    result = OCRResult(text="hello", confidence=0.9, engine_used="tesseract")
    assert needs_vision_fallback(result) is False


def test_needs_vision_fallback_returns_false_at_exact_threshold():
    result = OCRResult(text="hello", confidence=0.6, engine_used="tesseract")
    assert needs_vision_fallback(result) is False


def test_ocr_result_stores_all_fields():
    result = OCRResult(text="invoice", confidence=0.85, engine_used="easyocr")
    assert result.text == "invoice"
    assert result.confidence == 0.85
    assert result.engine_used == "easyocr"