from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from datetime import datetime, timedelta, timezone
from jose import JWTError, jwt
from passlib.context import CryptContext
from database import get_db
import schemas
import mysql.connector

# --- Konfigurasi ---
SECRET_KEY = "kunci_rahasia_super_aman_yang_harus_anda_ganti"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

# --- Fungsi Utility ---

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Memverifikasi password dengan memotongnya terlebih dahulu.
    """
    # PERBAIKAN: Potong juga password saat verifikasi
    password_bytes = plain_password.encode('utf-8')
    truncated_bytes = password_bytes[:72]
    return pwd_context.verify(truncated_bytes, hashed_password)

def get_password_hash(password: str) -> str:
    """
    Membuat hash dari password dengan memotongnya terlebih dahulu.
    """
    # PERBAIKAN: Potong password menjadi 72 byte sebelum di-hash
    password_bytes = password.encode('utf-8')
    truncated_bytes = password_bytes[:72]
    return pwd_context.hash(truncated_bytes)

def create_access_token(data: dict, expires_delta: timedelta):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + expires_delta
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# --- Dependensi FastAPI untuk Otentikasi ---
def get_current_user(token: str = Depends(oauth2_scheme), db: mysql.connector.MySQLConnection = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Tidak dapat memvalidasi kredensial",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: int = payload.get("id")
        user_role: str = payload.get("role")
        if user_id is None or user_role is None:
            raise credentials_exception
        token_data = schemas.TokenData(id=user_id, role=user_role)
    except JWTError:
        raise credentials_exception
    
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE id = %s", (token_data.id,))
    user = cursor.fetchone()
    cursor.close()
    
    if user is None:
        raise credentials_exception
    return token_data

def verify_admin(current_user: schemas.TokenData = Depends(get_current_user)):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Operasi ini membutuhkan hak akses admin",
        )
    return current_user