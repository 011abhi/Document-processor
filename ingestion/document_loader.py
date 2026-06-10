"""
document_loader.py
Detects the format of an uploaded document and decides
whether it needs OCR or can be read natively.
"""
from enum import Enum
from pathlib import Path
import fitz  # PyMuPDF


class DocumentFormat(Enum):
    PDF_NATIVE = "pdf_native"
    PDF_SCANNED = "pdf_scanned"
    IMAGE = "image"


CHARS_PER_PAGE_THRESHOLD = 100  # Threshold to determine if a PDF is scanned or native


def detect_format(file_path: str) -> DocumentFormat:
    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"File not found: {file_path}")

    if path.suffix.lower() in [".jpg", ".jpeg", ".png", ".tiff", ".tif"]:
        return DocumentFormat.IMAGE

    if path.suffix.lower() == ".pdf": #changing the suffix to fixed  extenstion to pdf
        doc = fitz.open(file_path) #here doc is the varialbe that holds the opened pdf
        total_chars = sum(len(page.get_text()) for page in doc)# to check the total number of charcter in the pdf file.
        avg_chars = total_chars / max(len(doc), 1)#here the avg_char is the average number of charcter in thepdf file.
        doc.close()

        if avg_chars > CHARS_PER_PAGE_THRESHOLD:
            return DocumentFormat.PDF_NATIVE
        else:
            return DocumentFormat.PDF_SCANNED

    raise ValueError(f"Unsupported file type: {path.suffix}")