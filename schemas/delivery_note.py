from pydantic import BaseModel
from typing import Optional, List

class DeliveryItem(BaseModel):
    description: Optional[str] = None
    quantity: Optional[float] = None
    unit: Optional[str] = None

class DeliveryNoteSchema(BaseModel):
    delivery_note_number: Optional[str] = None
    order_number: Optional[str] = None
    supplier_name: Optional[str] = None
    delivery_address: Optional[str] = None
    delivery_date: Optional[str] = None
    items: Optional[List[DeliveryItem]] = None
    total_items: Optional[int] = None
    received_by: Optional[str] = None
    notes: Optional[str] = None
