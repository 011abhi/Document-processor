from pydantic import BaseModel, field_validator
from typing import Optional, List

class QuotationItem(BaseModel):
    description: Optional[str] = None
    quantity: Optional[float] = None
    unit_price: Optional[float] = None
    total: Optional[float] = None

class QuotationSchema(BaseModel):
    quotation_number: Optional[str] = None
    vendor_name: Optional[str] = None
    customer_name: Optional[str] = None
    issue_date: Optional[str] = None
    valid_until: Optional[str] = None
    items: Optional[List[QuotationItem]] = None
    subtotal: Optional[float] = None
    tax_amount: Optional[float] = None
    total_amount: Optional[float] = None
    currency: Optional[str] = None
    payment_terms: Optional[str] = None
    notes: Optional[str] = None

    @field_validator("currency", mode="before")
    @classmethod
    def normalise_currency(cls, v):
        if v is not None:
            return str(v).upper().strip()
        return v
