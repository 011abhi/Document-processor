"""
Tests for preprocessing.py
"""
import numpy as np
import pytest
from ingestion.preprocessing import load_image, binarize, denoise


def test_load_image_raises_error_for_missing_file():
    with pytest.raises(FileNotFoundError):
        load_image("nonexistent_image.png")


def test_binarize_returns_binary_image():
    gray = np.ones((100, 100), dtype=np.uint8) * 128
    result = binarize(gray)
    assert result.shape == gray.shape
    unique_values = np.unique(result)
    assert all(v in [0, 255] for v in unique_values)


def test_denoise_returns_same_shape():
    gray = np.random.randint(0, 255, (100, 100), dtype=np.uint8)
    result = denoise(gray)
    assert result.shape == gray.shape