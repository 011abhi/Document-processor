import os
import instructor
from groq import Groq
from dotenv import load_dotenv
from schemas.invoice import InvoiceSchema
from schemas.contract import ContractSchema
from extractor.classifier import DocumentType

load_dotenv()

GROQ_MODEL = "llama-3.1-8b-instant"


def get_client(): #grock client used to connect the grock api 
    groq_client = Groq(api_key=os.getenv('GROQ_API_KEY'))
    return instructor.from_groq(groq_client, mode=instructor.Mode.JSON)#returns a client that can be used to intract with the grock api and return the response in json format 


def extract_invoice(text: str) -> InvoiceSchema: #extract the repsonse from grock api and return the response in form of invoice
    client = get_client()

    return client.chat.completions.create(
        model=GROQ_MODEL,
        response_model=InvoiceSchema,
        messages=[
            {
                "role": "system",
                "content": """You are an invoice data extraction expert.
Extract only information explicitly present in the text.
Never infer or make up values.
If a field is not present, leave it as null."""
            },
            {
                "role": "user",
                "content": f"Extract all invoice fields from this text:\n\n{text}"
            }
        ],
        temperature=0,
    )


def extract_contract(text: str) -> ContractSchema:#extract the response from grock  and return form of contract schema
    client = get_client()

    return client.chat.completions.create(
        model=GROQ_MODEL,
        response_model=ContractSchema,
        messages=[
            {
                "role": "system",
                "content": """You are a contract data extraction expert.
Extract only information explicitly present in the text.
Never infer or make up values.
If a field is not present, leave it as null."""
            },
            {
                "role": "user",
                "content": f"Extract all contract fields from this text:\n\n{text}"
            }
        ],
        temperature=0,
    )


def extract(text: str, document_type: DocumentType):#route to correct ectractor based on doc  return ectracted schema object 
    """
    Args:
        text: raw OCR text
        document_type: classified document type
    """
    if document_type == DocumentType.INVOICE:
        return extract_invoice(text)
    elif document_type == DocumentType.CONTRACT:
        return extract_contract(text)
    else:
        return None