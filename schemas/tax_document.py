from pydantic import BaseModel, field_validator
from typing import Optional

class TaxDocumentSchema(BaseModel):
    document_type: Optional[str] = None
    taxpayer_name: Optional[str] = None
    tax_reference: Optional[str] = None
    employer_name: Optional[str] = None
    employer_reference: Optional[str] = None
    tax_year: Optional[str] = None
    gross_income: Optional[float] = None
    tax_paid: Optional[float] = None
    national_insurance: Optional[float] = None
    net_income: Optional[float] = None
    currency: Optional[str] = None

    @field_validator("currency", mode="before")
    @classmethod
    def normalise_currency(cls, v):
        if v is not None:
            return str(v).upper().strip()
        return v
