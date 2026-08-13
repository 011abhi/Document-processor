from pydantic import BaseModel, field_validator
from typing import Optional, List

class CreditItem(BaseModel):
    description: Optional[str] = None
    quantity: Optional[float] = None
    unit_price: Optional[float] = None
    total: Optional[float] = None

class CreditNoteSchema(BaseModel):
    credit_note_number: Optional[str] = None
    original_invoice_number: Optional[str] = None
    vendor_name: Optional[str] = None
    customer_name: Optional[str] = None
    issue_date: Optional[str] = None
    reason: Optional[str] = None
    items: Optional[List[CreditItem]] = None
    subtotal: Optional[float] = None
    tax_amount: Optional[float] = None
    total_credit: Optional[float] = None
    currency: Optional[str] = None

    @field_validator("currency", mode="before")
    @classmethod
    def normalise_currency(cls, v):
        if v is not None:
            return str(v).upper().strip()
        return v
