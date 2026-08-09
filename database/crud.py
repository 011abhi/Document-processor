"""
crud.py
Create, Read, Update, Delete operations for all database tables.
Every database interaction goes through these functions.
"""
from sqlalchemy.orm import Session
from database.models import Document, Extraction, Review, Correction
from datetime import datetime


def save_document(db: Session, doc_id: str, filename: str,
                  file_path: str, document_type: str,
                  format: str, status: str,
                  ocr_text_preview: str, total_chars: int) -> Document:
    """Save a new uploaded document to the database."""
    doc = Document(
        id=doc_id,
        filename=filename,
        file_path=file_path,
        document_type=document_type,
        format=format,
        status=status,
        ocr_text_preview=ocr_text_preview,
        total_chars_extracted=total_chars,
        uploaded_at=datetime.utcnow()
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc


def save_extraction(db: Session, document_id: str,
                    extracted_fields: dict, confidence_score: float,
                    routing_decision: str, routing_reason: str) -> Extraction:
    """Save LLM extraction results for a document."""
    extraction = Extraction(
        document_id=document_id,
        extracted_fields=extracted_fields,
        confidence_score=confidence_score,
        routing_decision=routing_decision,
        routing_reason=routing_reason,
        processed_at=datetime.utcnow()
    )
    db.add(extraction)
    db.commit()
    db.refresh(extraction)
    return extraction


def save_review(db: Session, document_id: str,
                decision: str, time_taken: float = None) -> Review:
    """Save a human review decision."""
    review = Review(
        document_id=document_id,
        decision=decision,
        time_taken_seconds=time_taken,
        reviewed_at=datetime.utcnow()
    )
    db.add(review)
    db.commit()
    db.refresh(review)
    return review


def save_correction(db: Session, document_id: str, field_name: str,
                    original_value: str, corrected_value: str,
                    correction_type: str) -> Correction:
    """Save a field correction made by a human reviewer."""
    correction = Correction(
        document_id=document_id,
        field_name=field_name,
        original_value=str(original_value) if original_value else None,
        corrected_value=str(corrected_value) if corrected_value else None,
        correction_type=correction_type,
        corrected_at=datetime.utcnow()
    )
    db.add(correction)
    db.commit()
    db.refresh(correction)
    return correction


def get_all_documents(db: Session) -> list:
    """Get all documents ordered by most recent first."""
    return db.query(Document).order_by(Document.uploaded_at.desc()).all()


def get_document_by_id(db: Session, doc_id: str) -> Document:
    """Get a single document by its ID."""
    return db.query(Document).filter(Document.id == doc_id).first()


def get_pending_documents(db: Session) -> list:
    """Get all documents pending human review."""
    return db.query(Document).filter(
        Document.status == "pending_review"
    ).order_by(Document.uploaded_at.desc()).all()


def get_extraction_for_document(db: Session, document_id: str) -> Extraction:
    """Get the extraction result for a document."""
    return db.query(Extraction).filter(
        Extraction.document_id == document_id
    ).first()


def update_document_status(db: Session, doc_id: str, status: str) -> Document:
    """Update the status of a document."""
    doc = db.query(Document).filter(Document.id == doc_id).first()
    if doc:
        doc.status = status
        db.commit()
        db.refresh(doc)
    return doc


def get_analytics_summary(db: Session) -> dict:
    """Calculate real analytics from the database."""
    total = db.query(Document).count()
    auto_approved = db.query(Document).filter(
        Document.status == "auto_approved"
    ).count()
    pending = db.query(Document).filter(
        Document.status == "pending_review"
    ).count()

    auto_approval_rate = round(auto_approved / total, 2) if total > 0 else 0.0

    return {
        "total_documents": total,
        "auto_approved": auto_approved,
        "pending_review": pending,
        "auto_approval_rate": auto_approval_rate
    }
