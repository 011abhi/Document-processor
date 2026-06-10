
import cv2
import numpy as np
from PIL import Image


def preprocess_image(image_path: str) -> np.ndarray:
    image = load_image(image_path)
    image = deskew(image)
    image = binarize(image)
    image = denoise(image)
    return image


def load_image(image_path: str) -> np.ndarray:  #load the images and convert them into gryscale
    image = cv2.imread(image_path)
    if image is None:
        raise FileNotFoundError(f"Could not load image: {image_path}")
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    return gray


def deskew(image: np.ndarray) -> np.ndarray: #check the correct format of the image that is suitable for the OCR
    coords = np.column_stack(np.where(image > 0))
    if len(coords) == 0:
        return image
    angle = cv2.minAreaRect(coords)[-1]
    if angle < -45:
        angle = 90 + angle
    (h, w) = image.shape[:2]
    center = (w // 2, h // 2)
    matrix = cv2.getRotationMatrix2D(center, angle, 1.0)
    rotated = cv2.warpAffine(
        image, matrix, (w, h),
        flags=cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE
    )
    return rotated


def binarize(image: np.ndarray) -> np.ndarray: #converting the image into B&W so that the OCR gets best results
    binary = cv2.adaptiveThreshold(
        image,
        255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY,
        11,
        2
    )
    return binary


def denoise(image: np.ndarray) -> np.ndarray: #removing the noise from the image here median blur is used insead of average blur so the edages are preserved and noise is removed.
    denoised = cv2.medianBlur(image, 3)
    return denoised