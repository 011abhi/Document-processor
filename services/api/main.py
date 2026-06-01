from fastapi import FastAPI
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI(title="Document Processor API")

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "env": os.getenv("APP_ENV"),
        "db_configured": bool(os.getenv("DATABASE_URL"))
    }