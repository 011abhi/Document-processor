#routes each and every doc wheather to auto approve or human review based on confidence score
from dataclasses import dataclass
from enum import Enum


class RouteDecision(Enum):
    AUTO_APPROVE = "auto_approve"
    FAST_REVIEW = "fast_review"
    DETAILED_REVIEW = "detailed_review"


@dataclass
class RoutingResult:
    decision: RouteDecision
    reason: str
    confidence: float
    has_critical_failures: bool


AUTO_APPROVE_THRESHOLD = 0.85
FAST_REVIEW_THRESHOLD = 0.60


def has_critical_failures(validation_results: list) -> bool:#check if any validation results have a critical failure (severity high and not pass)
    return any(
        not r.passed and r.severity == "high"
        for r in validation_results
    )


def route_document(confidence: float,validation_results: list,anomaly_results: list = None) -> RoutingResult:
    critical = has_critical_failures(validation_results)

    has_anomalies = any(
        r.is_anomaly for r in (anomaly_results or [])
    )

    if critical:
        return RoutingResult(
            decision=RouteDecision.DETAILED_REVIEW,
            reason="Critical validation failure — requires detailed human review",
            confidence=confidence,
            has_critical_failures=True
        )

    if has_anomalies:
        return RoutingResult(
            decision=RouteDecision.DETAILED_REVIEW,
            reason="Statistical anomaly detected — requires detailed human review",
            confidence=confidence,
            has_critical_failures=False
        )

    if confidence >= AUTO_APPROVE_THRESHOLD:
        failed = [r for r in validation_results if not r.passed]
        if not failed:
            return RoutingResult(
                decision=RouteDecision.AUTO_APPROVE,
                reason="High confidence and all validations passed",
                confidence=confidence,
                has_critical_failures=False
            )

    if confidence >= FAST_REVIEW_THRESHOLD:
        return RoutingResult(
            decision=RouteDecision.FAST_REVIEW,
            reason="Medium confidence or minor validation warnings",
            confidence=confidence,
            has_critical_failures=False
        )

    return RoutingResult(
        decision=RouteDecision.DETAILED_REVIEW,
        reason="Low confidence — requires detailed human review",
        confidence=confidence,
        has_critical_failures=False
    )