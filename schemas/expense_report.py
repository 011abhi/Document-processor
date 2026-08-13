from pydantic import BaseModel, field_validator
from typing import Optional, List

class ExpenseItem(BaseModel):
    description: Optional[str] = None
    amount: Optional[float] = None
    category: Optional[str] = None
    date: Optional[str] = None

class ExpenseReportSchema(BaseModel):
    employee_name: Optional[str] = None
    employee_id: Optional[str] = None
    department: Optional[str] = None
    report_date: Optional[str] = None
    period_start: Optional[str] = None
    period_end: Optional[str] = None
    expenses: Optional[List[ExpenseItem]] = None
    total_amount: Optional[float] = None
    currency: Optional[str] = None
    status: Optional[str] = None
    approved_by: Optional[str] = None

    @field_validator("currency", mode="before")
    @classmethod
    def normalise_currency(cls, v):
        if v is not None:
            return str(v).upper().strip()
        return v

    @field_validator("total_amount", mode="before")
    @classmethod
    def amount_positive(cls, v):
        if v is not None and float(v) < 0:
            raise ValueError("Amount cannot be negative")
        return v
