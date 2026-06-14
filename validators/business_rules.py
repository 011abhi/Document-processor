import json
import os
from dataclasses import dataclass
from typing import Any


@dataclass
class RuleResult:
    rule: str
    passed: bool
    value: Any
    error: str = None
    severity: str = "low"


def load_rules() -> dict:
    """Load business rules from config file."""
    config_path = os.path.join(
        os.path.dirname(__file__), '..', 'config', 'business_rules.json'
    )
    with open(config_path) as f:
        return json.load(f)


def validate_invoice_rules(invoice) -> list: #retunrs the list of validaton resulrs for each field in the invoice scheme based on the bussness rules defined  bussness rules
    rules = load_rules()['invoice']
    results = []

    if invoice.total_amount is not None:
        if invoice.total_amount > rules['max_total_amount']:
            results.append(RuleResult(
                rule='max_total_amount',
                passed=False,
                value=invoice.total_amount,
                error=f"Total {invoice.total_amount} exceeds maximum {rules['max_total_amount']}",
                severity="high"
            ))
        elif invoice.total_amount < rules['min_total_amount']:
            results.append(RuleResult(
                rule='min_total_amount',
                passed=False,
                value=invoice.total_amount,
                error=f"Total {invoice.total_amount} is below minimum {rules['min_total_amount']}",
                severity="medium"
            ))
        else:
            results.append(RuleResult(
                rule='total_amount_range',
                passed=True,
                value=invoice.total_amount
            ))

    if invoice.currency is not None:
        if invoice.currency not in rules['allowed_currencies']:
            results.append(RuleResult(
                rule='currency',
                passed=False,
                value=invoice.currency,
                error=f"Currency {invoice.currency} not in allowed list",
                severity="medium"
            ))
        else:
            results.append(RuleResult(
                rule='currency',
                passed=True,
                value=invoice.currency
            ))

    if invoice.payment_terms is not None:
        allowed = rules['allowed_payment_terms']
        if invoice.payment_terms not in allowed:
            results.append(RuleResult(
                rule='payment_terms',
                passed=False,
                value=invoice.payment_terms,
                error=f"Payment terms '{invoice.payment_terms}' not in allowed list",
                severity="low"
            ))
        else:
            results.append(RuleResult(
                rule='payment_terms',
                passed=True,
                value=invoice.payment_terms
            ))

    return results