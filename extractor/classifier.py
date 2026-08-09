"""
classifier.py
Classifies a document as INVOICE, CONTRACT, RECEIPT, or UNKNOWN
using the first 800 characters of OCR text.
"""
from enum import Enum
from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()


class DocumentType(Enum):
    INVOICE = "invoice"
    CONTRACT = "contract"
    RECEIPT = "receipt"
    PURCHASE_ORDER = "purchase_order"
    UNKNOWN = "unknown"


CLASSIFICATION_EXAMPLES = """
EXAMPLE 1:
Text: "INVOICE NO: INV-2024-001 Bill To: John Smith Vendor: Apple Inc Date: 12/06/2026 Due Date: 12/07/2026 Item: MacBook Pro Qty: 1 Price: 2499.00 Total: 2499.00"
Classification: INVOICE
Reason: Has invoice number, vendor, due date, line items with prices

EXAMPLE 2:
Text: "SERVICE AGREEMENT entered into as of January 1 2026 between TechCorp Ltd (Company) and John Smith (Contractor). The Contractor agrees to provide software development services. Term: 12 months. Either party may terminate with 30 days written notice. Governing Law: England and Wales."
Classification: CONTRACT
Reason: Has parties, agreement terms, duration, termination clause, governing law

EXAMPLE 3:
Text: "RECEIPT Store: Tesco Express Date: 01/07/2026 Items: Milk 1.20 Bread 1.50 Coffee 3.00 Subtotal: 5.70 VAT: 0.30 Total Paid: 6.00 Card ending 4242 Thank you for shopping"
Classification: RECEIPT
Reason: Shows items already purchased, total paid, payment method, store name

EXAMPLE 4:
Text: "PURCHASE ORDER PO Number: PO-2024-789 Ship To: Warehouse A Order Date: 01/07/2026 Supplier: Samsung Electronics Items: Monitor x5 Unit Price: 300 Total: 1500 Delivery By: 15/07/2026"
Classification: PURCHASE_ORDER
Reason: Has PO number, supplier, delivery date, items to be delivered

EXAMPLE 5:
Text: "Dear Sir/Madam I am writing to express my interest in the position advertised. Please find attached my CV and cover letter."
Classification: UNKNOWN
Reason: None of the above document types
"""


def classify_document(text: str) -> DocumentType:
    """
    Classify a document type using OCR text.
    Uses few-shot examples for more accurate classification.

    Args:
        text: raw OCR text from the document

    Returns:
        DocumentType enum value
    """
    if not text or not text.strip():
        return DocumentType.UNKNOWN

    sample = text[:800].strip()

    client = Groq(api_key=os.getenv('GROQ_API_KEY'))

    prompt = f"""You are a document classification expert. Your job is to classify documents into exactly one category.

Categories:
- INVOICE: A bill requesting payment. Has invoice number, vendor details, line items, amounts owed, due date
- CONTRACT: A legal agreement between parties. Has parties named, terms, obligations, duration, signatures
- RECEIPT: Proof of payment already made. Has items purchased, total paid, payment method, transaction date
- PURCHASE_ORDER: A request to purchase goods. Has PO number, supplier, items to order, delivery date
- UNKNOWN: Does not clearly fit any category above

Here are examples of correct classifications:
{CLASSIFICATION_EXAMPLES}

Now classify this document:
Text: "{sample}"

Rules:
- Reply with ONLY one word from this list: INVOICE, CONTRACT, RECEIPT, PURCHASE_ORDER, UNKNOWN
- No explanation, no punctuation, just the single word
- If you are not at least 70% confident, reply UNKNOWN
- Do not default to INVOICE when unsure"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0,
        max_tokens=10
    )

    result = response.choices[0].message.content.strip().upper()

    # Clean up in case model adds punctuation
    result = result.replace(".", "").replace(",", "").strip()

    type_map = {
        "INVOICE": DocumentType.INVOICE,
        "CONTRACT": DocumentType.CONTRACT,
        "RECEIPT": DocumentType.RECEIPT,
        "PURCHASE_ORDER": DocumentType.PURCHASE_ORDER,
        "UNKNOWN": DocumentType.UNKNOWN
    }

    return type_map.get(result, DocumentType.UNKNOWN)