from typing import Optional, List
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime
from pydantic import BaseModel

# --- Models ---

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str
    full_name: Optional[str] = None
    is_active: bool = True

class Client(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    email: str = Field(unique=True)
    risk_profile: str  # Low, Medium, High, Critical
    avatar: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Transaction(SQLModel, table=True):
    id: Optional[str] = Field(default=None, primary_key=True) # Using string ID to match frontend mock
    amount: float
    currency: str = "USD"
    sender: str
    receiver: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: str # safe, suspicious, fraud
    risk_score: float
    
    # Location data stored as JSON or separate fields. For simplicity, separate fields here.
    lat: float
    lng: float
    city: str

# --- Schemas (Pydantic models for API) ---

class UserCreate(BaseModel):
    email: str
    password: str
    full_name: Optional[str] = None

class UserRead(BaseModel):
    id: int
    email: str
    full_name: Optional[str] = None
    is_active: bool

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
