from enum import Enum
from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()


class DocumentType(Enum):
    INVOICE = "invoice"
    CONTRACT = "contract"
    RECEIPT = "receipt"
    UNKNOWN = "unknown"


def classify_document(text: str) -> DocumentType: #if  the text is empty or not given then it will be returning the documnet type is unknow
    if not text or not text.strip(): 
        return DocumentType.UNKNOWN

    sample = text[:500]#only the first 500 characters of text 

    client = Groq(api_key=os.getenv('GROQ_API_KEY'))

    prompt = f"""Look at this document text and classify it as exactly one of these types:
INVOICE, CONTRACT, RECEIPT, UNKNOWN

Rules:
- INVOICE: has vendor, invoice number, line items, amounts due
- CONTRACT: has parties, terms, obligations, legal language
- RECEIPT: has items purchased, total paid, transaction date
- UNKNOWN: does not clearly fit any category

Document text:
{sample}

Reply with ONLY one word — the document type. No explanation."""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0,
        max_tokens=10
    )

    result = response.choices[0].message.content.strip().upper()

    type_map = {
        "INVOICE": DocumentType.INVOICE,
        "CONTRACT": DocumentType.CONTRACT,
        "RECEIPT": DocumentType.RECEIPT,
        "UNKNOWN": DocumentType.UNKNOWN
    }

    return type_map.get(result, DocumentType.UNKNOWN)