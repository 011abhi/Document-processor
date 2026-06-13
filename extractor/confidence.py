"""
confidence.py
Computes a confidence score for each extracted field.
Score is based on how clearly the value appeared in the OCR text.
"""
from dataclasses import dataclass
from typing import Any


@dataclass
class FieldConfidence:
    field_name: str
    value: Any
    score: float
    reason: str


def compute_field_confidence(
    field_name: str,
    extracted_value: Any,
    ocr_text: str
) -> FieldConfidence:
    """
    Compute confidence score for a single extracted field.

    Score breakdown:
    - 1.0  exact match found in OCR text
    - 0.7  partial match found in OCR text
    - 0.4  no match found in OCR text
    - 0.0  field is None or empty

    Args:
        field_name: name of the field
        extracted_value: value the LLM extracted
        ocr_text: original OCR text to check against

    Returns:
        FieldConfidence with score and reason
    """
    if extracted_value is None:
        return FieldConfidence(
            field_name=field_name,
            value=None,
            score=0.0,
            reason="Field not found in document"
        )

    value_str = str(extracted_value).lower().strip()
    ocr_lower = ocr_text.lower()

    if value_str in ocr_lower:
        return FieldConfidence(
            field_name=field_name,
            value=extracted_value,
            score=1.0,
            reason="Exact match found in OCR text"
        )

    words = value_str.split()
    matched_words = sum(1 for word in words if word in ocr_lower)

    if matched_words > 0:
        partial_score = 0.4 + (0.3 * matched_words / len(words))
        return FieldConfidence(
            field_name=field_name,
            value=extracted_value,
            score=round(partial_score, 2),
            reason=f"Partial match — {matched_words}/{len(words)} words found"
        )

    return FieldConfidence(
        field_name=field_name,
        value=extracted_value,
        score=0.4,
        reason="Value not directly found in OCR text"
    )


def compute_extraction_confidence(
    extracted_schema,
    ocr_text: str
) -> dict:
    """
    Compute confidence scores for all fields in an extracted schema.

    Args:
        extracted_schema: InvoiceSchema or ContractSchema object
        ocr_text: original OCR text

    Returns:
        dict mapping field names to FieldConfidence objects
    """
    field_confidences = {}
    data = extracted_schema.model_dump()

    for field_name, value in data.items():
        if isinstance(value, list):
            field_confidences[field_name] = FieldConfidence(
                field_name=field_name,
                value=value,
                score=0.8 if value else 0.0,
                reason="List field — manual check recommended"
            )
        else:
            field_confidences[field_name] = compute_field_confidence(
                field_name, value, ocr_text
            )

    overall_scores = [fc.score for fc in field_confidences.values()]
    overall = round(sum(overall_scores) / len(overall_scores), 2) if overall_scores else 0.0

    return {
        "fields": field_confidences,
        "overall_confidence": overall
    }