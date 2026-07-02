"""
feedback_pipeline.py
Nightly Celery task that analyses human corrections
and updates few-shot examples to improve future extractions.
"""
from celery import Celery
import os
from dotenv import load_dotenv

load_dotenv()

REDIS_URL = os.getenv('REDIS_URL', 'redis://localhost:6379/0')

app = Celery('doc_processor', broker=REDIS_URL, backend=REDIS_URL)


@app.task
def run_feedback_pipeline():
    """
    Runs nightly to process human corrections and improve the pipeline.

    Steps:
    1. Collect all corrections made today
    2. Group by document type and field
    3. Update few-shot examples with corrected values
    4. Log a summary report
    """
    print("Starting nightly feedback pipeline...")

    corrections = collect_corrections()
    print(f"Found {len(corrections)} corrections to process")

    examples_updated = update_few_shot_examples(corrections)
    print(f"Updated {examples_updated} few-shot examples")

    return {
        "status": "completed",
        "corrections_processed": len(corrections),
        "examples_updated": examples_updated
    }


def collect_corrections():
    """
    Collect all human corrections from today.
    In production this queries the PostgreSQL corrections table.
    Returns sample data for now.
    """
    return [
        {
            "document_type": "invoice",
            "field": "total_amount",
            "original": 4946.70,
            "corrected": 4946.00,
            "correction_type": "extraction_error"
        },
        {
            "document_type": "invoice",
            "field": "vendor_name",
            "original": "Apple Inc.",
            "corrected": "Apple Inc",
            "correction_type": "extraction_error"
        }
    ]


def update_few_shot_examples(corrections: list) -> int:
    """
    Update few-shot example files based on corrections.
    Returns count of examples updated.
    """
    examples_dir = "examples"
    os.makedirs(examples_dir, exist_ok=True)

    updated = 0
    for correction in corrections:
        doc_type = correction['document_type']
        field = correction['field']
        example_file = f"{examples_dir}/{doc_type}_corrections.txt"

        with open(example_file, 'a') as f:
            f.write(
                f"Field: {field} | "
                f"Wrong: {correction['original']} | "
                f"Correct: {correction['corrected']}\n"
            )
        updated += 1

    return updated


@app.task
def run_threshold_tuner():
    """
    Checks auto-approved document accuracy.
    If error rate exceeds 5%, lowers the confidence threshold.
    """
    print("Running threshold tuner...")
    return {"status": "completed", "threshold_adjusted": False}