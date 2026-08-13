from pydantic import BaseModel, field_validator
from typing import Optional, List

class Transaction(BaseModel):
    date: Optional[str] = None
    description: Optional[str] = None
    debit: Optional[float] = None
    credit: Optional[float] = None
    balance: Optional[float] = None

class BankStatementSchema(BaseModel):
    account_holder: Optional[str] = None
    account_number: Optional[str] = None
    sort_code: Optional[str] = None
    bank_name: Optional[str] = None
    statement_date: Optional[str] = None
    period_start: Optional[str] = None
    period_end: Optional[str] = None
    opening_balance: Optional[float] = None
    closing_balance: Optional[float] = None
    total_credits: Optional[float] = None
    total_debits: Optional[float] = None
    currency: Optional[str] = None
    transactions: Optional[List[Transaction]] = None

    @field_validator("currency", mode="before")
    @classmethod
    def normalise_currency(cls, v):
        if v is not None:
            return str(v).upper().strip()
        return v
