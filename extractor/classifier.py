"""
classifier.py
Classifies documents into 12 types using few-shot prompting.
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
    EXPENSE_REPORT = "expense_report"
    BANK_STATEMENT = "bank_statement"
    TAX_DOCUMENT = "tax_document"
    DELIVERY_NOTE = "delivery_note"
    CREDIT_NOTE = "credit_note"
    QUOTATION = "quotation"
    PAYSLIP = "payslip"
    UNKNOWN = "unknown"


def classify_document(text: str) -> DocumentType:
    """
    Classify a document into one of 12 types.
    Returns UNKNOWN if classification confidence is low.
    """
    if not text or not text.strip():
        return DocumentType.UNKNOWN

    sample = text[:800].strip()
    client = Groq(api_key=os.getenv("GROQ_API_KEY"))

    prompt = f"""You are a document classification expert. Read the document text and classify it.

Here are the 12 possible categories with their key identifying words:

INVOICE: contains words like invoice, invoice number, invoice date, due date, vendor, bill to, total amount due, payment terms
CONTRACT: contains words like agreement, contract, parties, terms and conditions, obligations, termination clause, governing law
RECEIPT: contains words like receipt, total paid, amount paid, payment received, transaction, thank you for purchase
PURCHASE_ORDER: contains words like purchase order, PO number, order number, ship to, delivery date, order date, supplier
EXPENSE_REPORT: contains words like expense report, expenses, reimbursement, expense claim, employee expenses, department, period
BANK_STATEMENT: contains words like bank statement, account number, sort code, opening balance, closing balance, transactions, debit, credit
TAX_DOCUMENT: contains words like P60, P45, tax year, tax deducted, gross pay, HMRC, national insurance, tax return, tax certificate
DELIVERY_NOTE: contains words like delivery note, delivery number, received by, items delivered, despatch note, consignment
CREDIT_NOTE: contains words like credit note, credit number, original invoice, reason for credit, credit amount, refund
QUOTATION: contains words like quotation, quote number, valid until, price estimate, quotation reference, proposal, estimate
PAYSLIP: contains words like payslip, pay slip, gross pay, net pay, national insurance, income tax, deductions, pay period, salary
UNKNOWN: does not contain enough words from any category above

Examples of correct classifications:
- "PAYSLIP Employee John Smith Pay Period June 2026 Gross Pay 3500 Income Tax 700 National Insurance 350 Net Pay 2450" -> PAYSLIP
- "BANK STATEMENT Account 12345678 Sort Code 20-00-00 Opening Balance 1000 Closing Balance 1500 Transactions" -> BANK_STATEMENT
- "EXPENSE REPORT Employee John Smith Department Sales Total Expenses 450 Period June 2026 Reimbursement" -> EXPENSE_REPORT
- "P60 END OF YEAR Tax Year 2025-26 Total Pay 35000 Tax Deducted 7000 National Insurance 3500 HMRC" -> TAX_DOCUMENT
- "INVOICE INV-001 Vendor Apple Inc Total Amount 5000 Due Date 30/06/2026 Payment Terms Net 30" -> INVOICE
- "DELIVERY NOTE DN-001 Items Delivered Monitor x5 Received By John Smith Supplier Samsung" -> DELIVERY_NOTE
- "CREDIT NOTE CN-001 Original Invoice INV-001 Reason Return Total Credit 500 Vendor Apple" -> CREDIT_NOTE
- "QUOTATION QT-001 Valid Until 30/07/2026 Price Estimate Laptop x2 999 each Total 1998" -> QUOTATION
- "Dear Sir I am writing about the job application please find my CV attached" -> UNKNOWN

Document to classify:
"{sample}"

Important rules:
- Reply with ONLY one word — exactly one of the 12 category names above
- Use underscores for multi-word categories: PURCHASE_ORDER, EXPENSE_REPORT, BANK_STATEMENT, TAX_DOCUMENT, DELIVERY_NOTE, CREDIT_NOTE
- No explanation, no punctuation, just the single category word
- If you are not confident, reply UNKNOWN"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0,
        max_tokens=10
    )

    result = response.choices[0].message.content.strip().upper()
    result = result.replace(".", "").replace(",", "").strip()

    type_map = {
        "INVOICE": DocumentType.INVOICE,
        "CONTRACT": DocumentType.CONTRACT,
        "RECEIPT": DocumentType.RECEIPT,
        "PURCHASE_ORDER": DocumentType.PURCHASE_ORDER,
        "EXPENSE_REPORT": DocumentType.EXPENSE_REPORT,
        "BANK_STATEMENT": DocumentType.BANK_STATEMENT,
        "TAX_DOCUMENT": DocumentType.TAX_DOCUMENT,
        "DELIVERY_NOTE": DocumentType.DELIVERY_NOTE,
        "CREDIT_NOTE": DocumentType.CREDIT_NOTE,
        "QUOTATION": DocumentType.QUOTATION,
        "PAYSLIP": DocumentType.PAYSLIP,
        "UNKNOWN": DocumentType.UNKNOWN
    }

    return type_map.get(result, DocumentType.UNKNOWN)
