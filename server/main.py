from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from datetime import timedelta
import mysql.connector

# Impor dari file-file lokal kita
from database import get_db
import schemas
import auth

app = FastAPI()

# --- Konfigurasi CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================================
# === ENDPOINTS OTENTIKASI (AUTH) ===
# ==================================

@app.post("/api/auth/register", response_model=schemas.User, status_code=status.HTTP_201_CREATED)
def register_user(user: schemas.UserCreate, db: mysql.connector.MySQLConnection = Depends(get_db)):
    cursor = db.cursor()
    try:
        cursor.execute("SELECT id FROM users WHERE email = %s", (user.email,))
        if cursor.fetchone():
            raise HTTPException(status_code=400, detail="Email sudah terdaftar")
        
        hashed_password = auth.get_password_hash(user.password)
        
        # PERBAIKAN: Menggunakan nama kolom 'hashed_password' yang benar dari SQL
        cursor.execute(
            "INSERT INTO users (nama, email, hashed_password) VALUES (%s, %s, %s)",
            (user.nama, user.email, hashed_password)
        )
        db.commit()
        user_id = cursor.lastrowid
        
        return {"id": user_id, "nama": user.nama, "email": user.email, "role": "pelanggan"}

    except mysql.connector.Error as err:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Kesalahan database: {err}")
    finally:
        cursor.close()

@app.post("/api/auth/login", response_model=schemas.Token)
def login_for_access_token(form_data: schemas.UserLogin, db: mysql.connector.MySQLConnection = Depends(get_db)):
    cursor = db.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (form_data.email,))
        user = cursor.fetchone()

        # PERBAIKAN: Membandingkan dengan kolom 'hashed_password' dari SQL
        if not user or not auth.verify_password(form_data.password, user['hashed_password']):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Email atau password salah",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = auth.create_access_token(
            data={"id": user['id'], "nama": user['nama'], "role": user['role']},
            expires_delta=access_token_expires
        )
        return {"access_token": access_token, "token_type": "bearer"}
    finally:
        cursor.close()

# ===============================
# === ENDPOINTS PUBLIK (PRODUK) ===
# ===============================
@app.get("/api/produk", response_model=List[schemas.Product])
def get_all_products(db: mysql.connector.MySQLConnection = Depends(get_db)):
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM produk ORDER BY id ASC")
    products = cursor.fetchall()
    cursor.close()
    return products

@app.get("/api/produk/{id}", response_model=schemas.Product)
def get_product_by_id(id: int, db: mysql.connector.MySQLConnection = Depends(get_db)):
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM produk WHERE id = %s", (id,))
    product = cursor.fetchone()
    cursor.close()
    if not product:
        raise HTTPException(status_code=404, detail="Produk tidak ditemukan")
    return product

# ... (Endpoint untuk orders dan admin akan kita kembangkan selanjutnya) ...