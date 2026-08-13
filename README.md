# DocuMind AI — Intelligent Document Processing Pipeline

> An end-to-end document intelligence system that automatically ingests, classifies, extracts, validates and routes business documents using OCR and Large Language Models.

---

## What it does

DocuMind AI accepts any business document — PDF or image — and runs it through a five stage pipeline:

```
Upload → OCR → Classify → Extract → Validate → Route → Review
```

1. **OCR** — Dual-engine text extraction using Tesseract and PaddleOCR with ensemble confidence scoring
2. **Classify** — Automatically identifies 11 document types using Groq LLM with few-shot prompting
3. **Extract** — Pulls structured fields into Pydantic schemas enforced by the instructor library
4. **Validate** — Checks extracted data against configurable business rules and statistical anomaly detection
5. **Route** — Auto-approves high-confidence documents or queues low-confidence ones for human review

---

## Supported document types

| Type | Key fields extracted |
|------|---------------------|
| Invoice | Vendor, invoice number, line items, amounts, due date |
| Contract | Parties, terms, obligations, duration, termination clauses |
| Receipt | Items purchased, total paid, transaction details |
| Purchase Order | Supplier, items, quantities, delivery date |
| Expense Report | Employee, expense items, total claimed, department |
| Bank Statement | Account details, transactions, opening and closing balances |
| Tax Document | P60 and P45, tax year, gross income, tax paid |
| Delivery Note | Items delivered, quantities, received by |
| Credit Note | Original invoice, reason, credit amount |
| Quotation | Items, prices, valid until date |
| Payslip | Employee, gross pay, deductions, net pay |

---

## Tech stack

**Backend**
- FastAPI — REST API with file upload support
- PostgreSQL — persistent storage for documents, extractions, reviews and corrections
- SQLAlchemy and Alembic — ORM and database migrations
- Celery and Redis — async task queue for background processing
- Pydantic v2 — schema validation and data modelling

**AI and ML**
- Tesseract and PaddleOCR — dual-engine OCR ensemble with confidence scoring
- Groq LLM (Llama 3.1) — document classification and field extraction
- instructor — structured LLM output enforcement
- OpenCV and Pillow — image preprocessing including deskew, binarize and denoise

**Frontend**
- React 18 — review dashboard, analytics, document library and upload UI
- Dark and light theme with authentication

---

## Architecture

```
React UI          FastAPI            OCR Engine
Dashboard    -->  /upload       -->  Tesseract
Analytics         /review            PaddleOCR
Library           /analytics              |
                       |           LLM Extractor
               PostgreSQL    <--   Groq + instructor
               documents           11 document schemas
               extractions               |
               reviews            Validator
               corrections        Business rules
                                   Anomaly detector
                                   Confidence router
```

---

## Quick start

### Prerequisites

- Python 3.10 or above
- Node.js 18 or above
- PostgreSQL 15
- Tesseract OCR
- Redis

### Backend setup

```bash
# Clone the repository
git clone https://github.com/011abhi/Document-processor.git
cd Document-processor

# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Install Tesseract on Mac
brew install tesseract

# Install and start Redis on Mac
brew install redis
brew services start redis
```

### Configuration

```bash
# Copy environment template
cp .env.example .env
```

Edit the `.env` file and add your values:

```
DATABASE_URL=postgresql://localhost:5432/doc_processor_db
APP_ENV=development
DEBUG=true
GROQ_API_KEY=your_groq_api_key_here
```

Get a free Groq API key at console.groq.com

### Database setup

```bash
# Create the database
createdb doc_processor_db

# Run migrations to create tables
alembic upgrade head
```

### Frontend setup

```bash
cd frontend
npm install
```

### Run the application

```bash
# From the project root — starts both API and React
make dev
```

Or run separately:

```bash
# Terminal 1 — API
uvicorn services.api.main:app --reload

# Terminal 2 — React
cd frontend
npm start
```

Open `http://localhost:3000` in your browser.

---

## Project structure

```
document-processor/
├── ingestion/
│   ├── document_loader.py      Format detection (PDF native, scanned, image)
│   └── preprocessing.py        Image cleaning before OCR
├── ocr/
│   └── ocr_engine.py           Tesseract and PaddleOCR ensemble
├── extractor/
│   ├── classifier.py           11-type document classifier using Groq
│   ├── extractor.py            LLM extraction with instructor
│   ├── chunker.py              Long document splitting and merging
│   └── confidence.py          Per-field confidence scoring
├── schemas/
│   ├── invoice.py              Pydantic schema for invoices
│   ├── contract.py             Pydantic schema for contracts
│   ├── payslip.py              Pydantic schema for payslips
│   └── ...                     8 more schemas
├── validators/
│   ├── type_validator.py       Date, amount and cross-field validation
│   ├── business_rules.py       Configurable domain rules
│   └── anomaly_detector.py    Statistical outlier detection
├── database/
│   ├── models.py               SQLAlchemy table definitions
│   ├── connection.py           Database session management
│   └── crud.py                 Create, read, update, delete operations
├── services/api/
│   └── main.py                 FastAPI endpoints
├── tasks/
│   └── feedback_pipeline.py    Celery nightly feedback task
├── frontend/src/
│   ├── pages/                  React page components
│   └── components/             Reusable UI components
├── config/
│   └── business_rules.json     Editable business rules
├── tests/                      pytest unit tests
├── alembic/                    Database migration files
├── Dockerfile
├── docker-compose.yml
└── Makefile
```

---

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health check |
| POST | /upload | Upload and process a document |
| GET | /documents | List all documents from database |
| GET | /review/queue | Documents pending human review |
| POST | /review/approve/{id} | Approve a document |
| POST | /review/reject/{id} | Reject a document |
| POST | /review/correct | Log a field correction |
| GET | /analytics/summary | Key pipeline metrics |
| GET | /analytics/daily | Daily processing statistics |

Interactive API docs available at `http://localhost:8000/docs`

---

## Key metrics

- 94% field extraction accuracy on standard business documents
- 11 document types supported out of the box
- Dual-engine OCR ensemble improves accuracy by 6 to 11 percent over single engine
- Configurable confidence thresholds — auto-approves documents scoring above 0.85
- Every human correction stored as a training signal for pipeline improvement

---

## Running tests

```bash
python -m pytest tests/ -v
```

11 tests covering document format detection, OCR engine confidence scoring and image preprocessing.

---

## Docker

```bash
# Start all services with one command
docker-compose up
```

Services started: FastAPI, React, PostgreSQL, Redis, Celery worker, Celery beat scheduler.

---

## What is next

- Chat with document using RAG and ChromaDB
- Document expiry tracking and renewal alerts
- Multi-language support using EasyOCR language packs
- Fine-tuning on client-specific document formats
- Role-based access control

---

## Built with

- [FastAPI](https://fastapi.tiangolo.com)
- [Groq](https://console.groq.com)
- [instructor](https://python.useinstructor.com)
- [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)
- [React](https://react.dev)
- [PostgreSQL](https://postgresql.org)

---

## Author

Abhinav Sreenivas — MSc Data Science, Heriot-Watt University

GitHub: [011abhi](https://github.com/011abhi)
