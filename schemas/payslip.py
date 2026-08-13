from pydantic import BaseModel, field_validator
from typing import Optional, List

class PayslipItem(BaseModel):
    description: Optional[str] = None
    amount: Optional[float] = None

class PayslipSchema(BaseModel):
    employee_name: Optional[str] = None
    employee_id: Optional[str] = None
    employer_name: Optional[str] = None
    pay_period: Optional[str] = None
    pay_date: Optional[str] = None
    gross_pay: Optional[float] = None
    income_tax: Optional[float] = None
    national_insurance: Optional[float] = None
    pension: Optional[float] = None
    other_deductions: Optional[float] = None
    total_deductions: Optional[float] = None
    net_pay: Optional[float] = None
    currency: Optional[str] = None
    earnings: Optional[List[PayslipItem]] = None
    deductions: Optional[List[PayslipItem]] = None

    @field_validator("currency", mode="before")
    @classmethod
    def normalise_currency(cls, v):
        if v is not None:
            return str(v).upper().strip()
        return v
