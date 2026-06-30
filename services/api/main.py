from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI(title="Document Processor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "env": os.getenv("APP_ENV"),
        "db_configured": bool(os.getenv("DATABASE_URL"))
    }

@app.get("/review/queue")
def get_review_queue():
    """Returns list of documents pending human review."""
    return [
        {
            "id": 1,
            "name": "invoice_apple_june.pdf",
            "status": "pending_review",
            "confidence": 0.92,
            "document_type": "invoice",
            "extracted": {
                "vendor_name": "Apple Inc",
                "invoice_number": "INV-2024-001",
                "total_amount": 4946.70,
                "currency": "GBP",
                "due_date": "12/07/2026",
                "payment_terms": "Net 30"
            }
        },
        {
            "id": 2,
            "name": "contract_microsoft.pdf",
            "status": "pending_review",
            "confidence": 0.65,
            "document_type": "contract",
            "extracted": {
                "vendor_name": "Microsoft Ltd",
                "invoice_number": "INV-2024-002",
                "total_amount": 12500.00,
                "currency": "USD",
                "due_date": "01/08/2026",
                "payment_terms": "Net 60"
            }
        }
    ]

@app.post("/review/approve/{doc_id}")
def approve_document(doc_id: int):
    """Approve a document — mark as processed."""
    return {"status": "approved", "doc_id": doc_id}

@app.post("/review/reject/{doc_id}")
def reject_document(doc_id: int):
    """Reject a document — send back for reprocessing."""
    return {"status": "rejected", "doc_id": doc_id}

@app.post("/review/correct")
def correct_field(correction: dict):
    """Log a field correction from a human reviewer."""
    return {"status": "correction logged", "data": correction}