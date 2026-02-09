from pydantic import BaseModel, Field
from typing import Optional
from uuid import UUID
from datetime import datetime

class User(BaseModel):
    id: UUID
    email: str
    name: Optional[str] = None
    hashed_password: str
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

class UserCreate(BaseModel):
    email: str
    name: Optional[str] = None
    password: str  # Plain password before hashing

class UserResponse(BaseModel):
    id: UUID
    email: str
    name: Optional[str] = None
    created_at: Optional[datetime] = None
