from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
import shutil
import uuid
from pathlib import Path

load_dotenv()

app = FastAPI(title="Document Processor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path("uploaded_docs")
UPLOAD_DIR.mkdir(exist_ok=True)


def extract_text_from_native_pdf(file_path: str) -> str:
    import fitz
    doc = fitz.open(file_path)
    text = " ".join(page.get_text() for page in doc)
    doc.close()
    return text


def extract_text_from_scanned_pdf(file_path: str) -> str:
    import fitz
    from ingestion.preprocessing import preprocess_image
    from ocr.ocr_engine import ensemble_ocr
    import tempfile
    doc = fitz.open(file_path)
    all_text = []
    for page_num in range(len(doc)):
        page = doc[page_num]
        mat = fitz.Matrix(2.0, 2.0)
        pix = page.get_pixmap(matrix=mat)
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
            pix.save(tmp.name)
            try:
                processed = preprocess_image(tmp.name)
                ocr_result = ensemble_ocr(processed)
                if ocr_result.text.strip():
                    all_text.append(ocr_result.text)
            except Exception as e:
                all_text.append(f"[Page {page_num + 1} OCR failed: {str(e)}]")
    doc.close()
    return "\n".join(all_text)


def extract_text_from_image(file_path: str) -> str:
    from ingestion.preprocessing import preprocess_image
    from ocr.ocr_engine import ensemble_ocr
    processed = preprocess_image(file_path)
    ocr_result = ensemble_ocr(processed)
    return ocr_result.text


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "env": os.getenv("APP_ENV"),
        "db_configured": bool(os.getenv("DATABASE_URL"))
    }


@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    allowed_types = [".pdf", ".jpg", ".jpeg", ".png", ".tiff", ".tif"]
    suffix = Path(file.filename).suffix.lower()
    if suffix not in allowed_types:
        raise HTTPException(status_code=400, detail=f"Unsupported file type: {suffix}")
    doc_id = str(uuid.uuid4())[:8]
    save_path = UPLOAD_DIR / f"{doc_id}_{file.filename}"
    with open(save_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    try:
        from ingestion.document_loader import detect_format, DocumentFormat
        doc_format = detect_format(str(save_path))
        if doc_format == DocumentFormat.PDF_NATIVE:
            ocr_text = extract_text_from_native_pdf(str(save_path))
        elif doc_format == DocumentFormat.PDF_SCANNED:
            ocr_text = extract_text_from_scanned_pdf(str(save_path))
        else:
            ocr_text = extract_text_from_image(str(save_path))
        if not ocr_text.strip():
            return {"doc_id": doc_id, "filename": file.filename, "error": "No text extracted", "status": "extraction_failed"}
        from extractor.classifier import classify_document, DocumentType
        from extractor.extractor import extract
        from extractor.confidence import compute_extraction_confidence
        from router import route_document
        from validators.type_validator import validate_invoice
        doc_type = classify_document(ocr_text)
        if doc_type == DocumentType.UNKNOWN:
            return {"doc_id": doc_id, "filename": file.filename, "document_type": "unknown", "ocr_text_preview": ocr_text[:300], "status": "unknown_type"}
        extraction = extract(ocr_text, doc_type)
        if extraction is None:
            return {"doc_id": doc_id, "filename": file.filename, "error": "Extraction returned no data", "status": "extraction_failed"}
        confidence_data = compute_extraction_confidence(extraction, ocr_text)
        validations = validate_invoice(extraction) if hasattr(extraction, "total_amount") else []
        routing = route_document(confidence_data["overall_confidence"], validations)
        extracted_fields = extraction.model_dump()
        cleaned_fields = {}
        for key, value in extracted_fields.items():
            if value is None:
                continue
            if isinstance(value, list):
                if value:
                    cleaned_fields[key] = value
            else:
                cleaned_fields[key] = value
        return {"doc_id": doc_id, "filename": file.filename, "format": doc_format.value, "document_type": doc_type.value, "confidence": confidence_data["overall_confidence"], "routing_decision": routing.decision.value, "routing_reason": routing.reason, "extracted_fields": cleaned_fields, "ocr_text_preview": ocr_text[:300], "total_chars_extracted": len(ocr_text), "status": "success"}
    except Exception as e:
        return {"doc_id": doc_id, "filename": file.filename, "error": str(e), "status": "processing_failed"}


@app.get("/review/queue")
def get_review_queue():
    return [
        {"id": 1, "name": "invoice_apple_june.pdf", "status": "pending_review", "confidence": 0.92, "document_type": "invoice", "extracted": {"vendor_name": "Apple Inc", "invoice_number": "INV-2024-001", "total_amount": 4946.70, "currency": "GBP", "due_date": "12/07/2026", "payment_terms": "Net 30"}},
        {"id": 2, "name": "contract_microsoft.pdf", "status": "pending_review", "confidence": 0.65, "document_type": "contract", "extracted": {"vendor_name": "Microsoft Ltd", "invoice_number": "INV-2024-002", "total_amount": 12500.00, "currency": "USD", "due_date": "01/08/2026", "payment_terms": "Net 60"}}
    ]


@app.post("/review/approve/{doc_id}")
def approve_document(doc_id: int):
    return {"status": "approved", "doc_id": doc_id}


@app.post("/review/reject/{doc_id}")
def reject_document(doc_id: int):
    return {"status": "rejected", "doc_id": doc_id}


@app.post("/review/correct")
def correct_field(correction: dict):
    return {"status": "correction logged", "data": correction}


@app.get("/analytics/summary")
def get_analytics_summary():
    return {"auto_approval_rate": 0.73, "extraction_accuracy": 0.94, "documents_processed_today": 47, "average_review_time_minutes": 1.8, "ocr_confidence_average": 0.84, "queue_depth": 3, "top_failure_fields": [{"field": "due_date", "failure_rate": 0.12}, {"field": "tax_amount", "failure_rate": 0.08}, {"field": "payment_terms", "failure_rate": 0.05}]}


@app.get("/analytics/daily")
def get_daily_stats():
    return [{"date": "Jun 24", "processed": 38, "auto_approved": 27}, {"date": "Jun 25", "processed": 52, "auto_approved": 39}, {"date": "Jun 26", "processed": 41, "auto_approved": 28}, {"date": "Jun 27", "processed": 63, "auto_approved": 48}, {"date": "Jun 28", "processed": 55, "auto_approved": 42}, {"date": "Jun 29", "processed": 44, "auto_approved": 31}, {"date": "Jun 30", "processed": 47, "auto_approved": 34}]
