from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# --- Skema Produk ---
class ProductBase(BaseModel):
    nama: str
    deskripsi: Optional[str] = None
    harga: int
    stok: int = 0
    gambar: str

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    class Config:
        from_attributes = True

# --- Skema User & Token ---
class UserBase(BaseModel):
    email: str

class UserCreate(UserBase):
    nama: str
    password: str

class UserLogin(UserBase):
    password: str

class User(UserBase):
    id: int
    nama: str
    role: str
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    id: Optional[int] = None
    role: Optional[str] = None

# --- Skema Pesanan (Order) ---
class CartItem(BaseModel):
    id: int
    quantity: int

class OrderCreate(BaseModel):
    cartItems: List[CartItem]

class OrderItem(BaseModel):
    quantity: int
    price: int
    nama: str
    gambar: str

class Order(BaseModel):
    id: int
    customerName: Optional[str] = "Pengguna Dihapus"
    order_date: datetime
    total: int
    status: str