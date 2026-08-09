from sqlalchemy import Column, String, Float, Integer, DateTime, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import declarative_base
from datetime import datetime
import uuid

Base = declarative_base()


def generate_uuid():
    return str(uuid.uuid4())[:8]


class Document(Base):
    __tablename__ = "documents"

    id = Column(String, primary_key=True, default=generate_uuid)
    filename = Column(String, nullable=False)
    file_path = Column(String, nullable=False)
    document_type = Column(String, nullable=True)
    format = Column(String, nullable=True)
    status = Column(String, default="pending")
    uploaded_at = Column(DateTime, default=datetime.utcnow)
    total_chars_extracted = Column(Integer, nullable=True)
    ocr_text_preview = Column(Text, nullable=True)


class Extraction(Base):
    __tablename__ = "extractions"

    id = Column(Integer, primary_key=True, autoincrement=True)
    document_id = Column(String, nullable=False)
    extracted_fields = Column(JSONB, nullable=True)
    confidence_score = Column(Float, nullable=True)
    routing_decision = Column(String, nullable=True)
    routing_reason = Column(Text, nullable=True)
    processed_at = Column(DateTime, default=datetime.utcnow)


class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, autoincrement=True)
    document_id = Column(String, nullable=False)
    decision = Column(String, nullable=False)
    reviewed_at = Column(DateTime, default=datetime.utcnow)
    time_taken_seconds = Column(Float, nullable=True)


class Correction(Base):
    __tablename__ = "corrections"

    id = Column(Integer, primary_key=True, autoincrement=True)
    document_id = Column(String, nullable=False)
    field_name = Column(String, nullable=False)
    original_value = Column(Text, nullable=True)
    corrected_value = Column(Text, nullable=True)
    correction_type = Column(String, nullable=True)
    corrected_at = Column(DateTime, default=datetime.utcnow)
