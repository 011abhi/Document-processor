from pydantic import BaseModel, field_validator 
from typing import Optional, List
from datetime import date


class LineItem(BaseModel):
    description: Optional[str] = None
    quantity: Optional[float] = None
    unit_price: Optional[float] = None
    total: Optional[float] = None


class InvoiceSchema(BaseModel):
    vendor_name: Optional[str] = None
    invoice_number: Optional[str] = None
    invoice_date: Optional[str] = None
    due_date: Optional[str] = None
    line_items: Optional[List[LineItem]] = None
    subtotal: Optional[float] = None
    tax_amount: Optional[float] = None
    total_amount: Optional[float] = None
    payment_terms: Optional[str] = None
    currency: Optional[str] = None

    @field_validator('total_amount', 'tax_amount', 'subtotal', mode='before')
    @classmethod
    def amount_must_be_positive(cls, v): #if positive amount is not given then an error is raised
        if v is not None and float(v) < 0:
            raise ValueError('Amount cannot be negative')
        return v

    @field_validator('currency', mode='before')
    @classmethod
    def normalise_currency(cls, v):
        """Normalise currency to uppercase — usd becomes USD."""
        if v is not None:
            return str(v).upper().strip()
        return v