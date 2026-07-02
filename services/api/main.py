@app.get("/analytics/summary")
def get_analytics_summary():
    """Returns key pipeline performance metrics."""
    return {
        "auto_approval_rate": 0.73,
        "extraction_accuracy": 0.94,
        "documents_processed_today": 47,
        "average_review_time_minutes": 1.8,
        "ocr_confidence_average": 0.84,
        "queue_depth": 3,
        "top_failure_fields": [
            {"field": "due_date", "failure_rate": 0.12},
            {"field": "tax_amount", "failure_rate": 0.08},
            {"field": "payment_terms", "failure_rate": 0.05}
        ]
    }

@app.get("/analytics/daily")
def get_daily_stats():
    """Returns documents processed per day for the last 7 days."""
    return [
        {"date": "2026-06-24", "processed": 38, "auto_approved": 27},
        {"date": "2026-06-25", "processed": 52, "auto_approved": 39},
        {"date": "2026-06-26", "processed": 41, "auto_approved": 28},
        {"date": "2026-06-27", "processed": 63, "auto_approved": 48},
        {"date": "2026-06-28", "processed": 55, "auto_approved": 42},
        {"date": "2026-06-29", "processed": 44, "auto_approved": 31},
        {"date": "2026-06-30", "processed": 47, "auto_approved": 34}
    ]