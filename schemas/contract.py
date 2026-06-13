from pydantic import BaseModel, field_validator
from typing import Optional, List


class Party(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None


class ContractSchema(BaseModel):
    parties: Optional[List[Party]] = None
    effective_date: Optional[str] = None
    expiry_date: Optional[str] = None
    term_months: Optional[int] = None
    contract_value: Optional[float] = None
    currency: Optional[str] = None
    key_obligations: Optional[List[str]] = None
    termination_clauses: Optional[List[str]] = None
    governing_law: Optional[str] = None
    payment_terms: Optional[str] = None

    @field_validator('contract_value', mode='before')
    @classmethod
    def value_must_be_positive(cls, v):#if contract value is neg then error 
        if v is not None and float(v) < 0:
            raise ValueError('Contract value cannot be negative')
        return v

    @field_validator('currency', mode='before')
    @classmethod
    def normalise_currency(cls, v):
        if v is not None:
            return str(v).upper().strip()#make currency to uppercase  to maintain a standard format 
        return v

    @field_validator('term_months', mode='before')
    @classmethod
    def term_must_be_positive(cls, v):# the contact terams must be +ve if not error
        if v is not None and int(v) <= 0:
            raise ValueError('Term months must be greater than zero')
        return v