"""
extractor.py
Uses Groq LLM with instructor to extract structured data
from OCR text into a Pydantic schema.
"""
import os
import instructor
from groq import Groq
from dotenv import load_dotenv
from schemas.invoice import InvoiceSchema
from schemas.contract import ContractSchema
from extractor.classifier import DocumentType

load_dotenv()

GROQ_MODEL = "llama-3.1-8b-instant"

STRICT_RULES = """
CRITICAL RULES:
- Extract ONLY information that is explicitly written in the document text
- If a field is not clearly present in the text, return null — never guess
- Never invent, infer, or hallucinate values
- Do not use example values or placeholder data
- You will be penalised for returning values not present in the source text
"""


def get_client():
    """Creates and returns an instructor-patched Groq client."""
    groq_client = Groq(api_key=os.getenv('GROQ_API_KEY'))
    return instructor.from_groq(groq_client, mode=instructor.Mode.JSON)


def extract_invoice(text: str) -> InvoiceSchema:
    """
    Extract invoice fields from OCR text.
    Returns InvoiceSchema with only fields present in the text.
    All missing fields return null.
    """
    client = get_client()

    return client.chat.completions.create(
        model=GROQ_MODEL,
        response_model=InvoiceSchema,
        messages=[
            {
                "role": "system",
                "content": f"""You are a strict invoice data extraction system.
If the document is not an invoice, return all fields as null.
{STRICT_RULES}"""
            },
            {
                "role": "user",
                "content": f"Extract all invoice fields from this text:\n\n{text}"
            }
        ],
        temperature=0,
    )


def extract_contract(text: str) -> ContractSchema:
    """
    Extract contract fields from OCR text.
    Returns ContractSchema with only fields present in the text.
    All missing fields return null.
    """
    client = get_client()

    return client.chat.completions.create(
        model=GROQ_MODEL,
        response_model=ContractSchema,
        messages=[
            {
                "role": "system",
                "content": f"""You are a strict contract data extraction system.
If the document is not a contract, return all fields as null.
{STRICT_RULES}"""
            },
            {
                "role": "user",
                "content": f"Extract all contract fields from this text:\n\n{text}"
            }
        ],
        temperature=0,
    )


def extract(text: str, document_type: DocumentType):
    """
    Route to the correct extractor based on document type.

    Args:
        text: raw OCR text from the document
        document_type: classified document type from classifier.py

    Returns:
        Extracted schema object or None if type is unsupported
    """
    if document_type == DocumentType.INVOICE:
        return extract_invoice(text)
    elif document_type == DocumentType.CONTRACT:
        return extract_contract(text)
    else:
        return None