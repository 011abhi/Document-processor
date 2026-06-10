"""
Tests for document_loader.py
"""
import tempfile
import pytest
from ingestion.document_loader import detect_format, DocumentFormat


def test_raises_error_for_missing_file():
    with pytest.raises(FileNotFoundError):
        detect_format("this_file_does_not_exist.pdf")


def test_raises_error_for_unsupported_format():
    with tempfile.NamedTemporaryFile(suffix=".xyz", delete=False) as f:
        with pytest.raises(ValueError):
            detect_format(f.name)


def test_image_png_detected_correctly():
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as f:
        result = detect_format(f.name)
    assert result == DocumentFormat.IMAGE


def test_image_jpeg_detected_correctly():
    with tempfile.NamedTemporaryFile(suffix=".jpg", delete=False) as f:
        result = detect_format(f.name)
    assert result == DocumentFormat.IMAGE