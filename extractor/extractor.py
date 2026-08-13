"""
extractor.py
Routes documents to the correct extractor based on document type.
Supports 11 document types.
"""
import os
import instructor
from groq import Groq
from dotenv import load_dotenv
from extractor.classifier import DocumentType

load_dotenv()

GROQ_MODEL = "llama-3.1-8b-instant"

STRICT_RULES = """
CRITICAL RULES:
- Extract ONLY information explicitly written in the document text
- If a field is not clearly present, return null — never guess
- Never invent, infer, or hallucinate values
- Do not use example values or placeholder data
- You will be penalised for returning values not present in the source text
"""


def get_client():
    """Creates and returns an instructor-patched Groq client."""
    groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    return instructor.from_groq(groq_client, mode=instructor.Mode.JSON)


def extract_with_schema(text: str, schema_class, doc_type_name: str):
    """Generic extractor that works with any Pydantic schema."""
    client = get_client()
    return client.chat.completions.create(
        model=GROQ_MODEL,
        response_model=schema_class,
        messages=[
            {
                "role": "system",
                "content": f"""You are a strict {doc_type_name} data extraction system.
If the document is not a {doc_type_name}, return all fields as null.
{STRICT_RULES}"""
            },
            {
                "role": "user",
                "content": f"Extract all {doc_type_name} fields from this text:\n\n{text}"
            }
        ],
        temperature=0,
    )


def extract(text: str, document_type: DocumentType):
    """
    Route to the correct extractor based on document type.

    Args:
        text: raw OCR text from the document
        document_type: classified document type

    Returns:
        Extracted schema object or None if type is unsupported
    """
    from schemas.invoice import InvoiceSchema
    from schemas.contract import ContractSchema
    from schemas.expense_report import ExpenseReportSchema
    from schemas.bank_statement import BankStatementSchema
    from schemas.tax_document import TaxDocumentSchema
    from schemas.delivery_note import DeliveryNoteSchema
    from schemas.credit_note import CreditNoteSchema
    from schemas.quotation import QuotationSchema
    from schemas.payslip import PayslipSchema

    schema_map = {
        DocumentType.INVOICE: (InvoiceSchema, "invoice"),
        DocumentType.CONTRACT: (ContractSchema, "contract"),
        DocumentType.EXPENSE_REPORT: (ExpenseReportSchema, "expense report"),
        DocumentType.BANK_STATEMENT: (BankStatementSchema, "bank statement"),
        DocumentType.TAX_DOCUMENT: (TaxDocumentSchema, "tax document"),
        DocumentType.DELIVERY_NOTE: (DeliveryNoteSchema, "delivery note"),
        DocumentType.CREDIT_NOTE: (CreditNoteSchema, "credit note"),
        DocumentType.QUOTATION: (QuotationSchema, "quotation"),
        DocumentType.PAYSLIP: (PayslipSchema, "payslip"),
    }

    if document_type in schema_map:
        schema_class, doc_type_name = schema_map[document_type]
        return extract_with_schema(text, schema_class, doc_type_name)

    return None
