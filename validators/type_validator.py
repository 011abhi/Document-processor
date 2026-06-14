from dataclasses import dataclass
from typing import Any
from datetime import datetime


@dataclass
class ValidationResult:
    field: str
    value: Any
    passed: bool
    error: str = None
    severity: str = "low"


def validate_date(field: str, value: str) -> ValidationResult: #validate the data string in real date with the range
    if value is None:
        return ValidationResult(field=field, value=value, passed=True)

    formats = ["%d/%m/%Y", "%Y-%m-%d", "%m/%d/%Y", "%d-%m-%Y"]

    for fmt in formats:
        try:
            parsed = datetime.strptime(str(value), fmt)
            if parsed.year < 2000 or parsed.year > 2100:
                return ValidationResult(
                    field=field,
                    value=value,
                    passed=False,
                    error=f"Date year {parsed.year} is outside plausible range",
                    severity="medium"
                )
            return ValidationResult(field=field, value=value, passed=True)
        except ValueError:
            continue

    return ValidationResult(
        field=field,
        value=value,
        passed=False,
        error=f"Could not parse date: {value}",
        severity="low"
    )


def validate_amount(field: str, value: float) -> ValidationResult: #validate the amount to be a numver+ve
    if value is None:
        return ValidationResult(field=field, value=value, passed=True)

    try:
        amount = float(value)
    except (ValueError, TypeError):
        return ValidationResult(
            field=field,
            value=value,
            passed=False,
            error=f"{field} must be a number",
            severity="high"
        )

    if amount < 0:
        return ValidationResult(
            field=field,
            value=value,
            passed=False,
            error=f"{field} cannot be negative",
            severity="high"
        )

    return ValidationResult(field=field, value=value, passed=True)


def validate_invoice(invoice) -> list: #validate all type of field in the invoice schema and return list of validation results for each field
    results = []

    results.append(validate_amount('total_amount', invoice.total_amount))
    results.append(validate_amount('tax_amount', invoice.tax_amount))
    results.append(validate_amount('subtotal', invoice.subtotal))
    results.append(validate_date('invoice_date', invoice.invoice_date))
    results.append(validate_date('due_date', invoice.due_date))

    if (invoice.total_amount and invoice.subtotal and invoice.tax_amount):
        expected = invoice.subtotal + invoice.tax_amount
        if abs(expected - invoice.total_amount) > 0.01:
            results.append(ValidationResult(
                field='total_amount',
                value=invoice.total_amount,
                passed=False,
                error=f"Total {invoice.total_amount} does not match subtotal + tax {expected:.2f}",
                severity="high"
            ))

    return results