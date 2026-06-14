from dataclasses import dataclass
from typing import Optional
import math


@dataclass
class AnomalyResult:
    field: str
    value: float
    is_anomaly: bool
    reason: str = None
    historical_mean: Optional[float] = None
    deviation: Optional[float] = None


def compute_std_deviation(values: list) -> float: #compute the standard deviation of a list no 
    if len(values) < 2:
        return 0.0
    mean = sum(values) / len(values)
    variance = sum((x - mean) ** 2 for x in values) / len(values)
    return math.sqrt(variance)


def detect_anomaly(field: str,current_value: float,historical_values: list,threshold: float = 2.0) -> AnomalyResult:
    #  retunsAnomalyResult with is_anomaly flag and reason

    if not historical_values or len(historical_values) < 3:
        return AnomalyResult(
            field=field,
            value=current_value,
            is_anomaly=False,
            reason="Not enough historical data to detect anomalies"
        )

    mean = sum(historical_values) / len(historical_values)
    std = compute_std_deviation(historical_values)

    if std == 0:
        return AnomalyResult(
            field=field,
            value=current_value,
            is_anomaly=False,
            reason="All historical values are identical",
            historical_mean=mean
        )

    deviation = abs(current_value - mean) / std

    if deviation > threshold:
        return AnomalyResult(
            field=field,
            value=current_value,
            is_anomaly=True,
            reason=f"Value is {deviation:.1f} standard deviations from historical mean of {mean:.2f}",
            historical_mean=mean,
            deviation=deviation
        )

    return AnomalyResult(
        field=field,
        value=current_value,
        is_anomaly=False,
        reason="Within normal range",
        historical_mean=mean,
        deviation=deviation
    )


def check_invoice_anomalies(invoice, historical_totals: list) -> list:
    """
    Check invoice fields for anomalies against historical data.

    Args:
        invoice: extracted InvoiceSchema object
        historical_totals: list of past invoice totals from same vendor

    Returns:
        list of AnomalyResult objects
    """
    results = []

    if invoice.total_amount is not None:
        results.append(detect_anomaly(
            field='total_amount',
            current_value=invoice.total_amount,
            historical_values=historical_totals
        ))

    return results