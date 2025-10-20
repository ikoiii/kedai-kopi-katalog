import mysql.connector
from fastapi import HTTPException
from mysql.connector import Error

# Konfigurasi database Anda
db_config = {
    'host': 'localhost',
    'user': 'root',
    'password': '',
    'database': 'kedai_kopi_db'
}

def get_db():
    """
    Dependency untuk FastAPI: Membuka koneksi DB per permintaan 
    dan menutupnya setelah selesai.
    """
    conn = None
    try:
        conn = mysql.connector.connect(**db_config)
        yield conn
    except Error as e:
        print(f"Error saat menghubungkan ke MySQL: {e}")
        # Di lingkungan produksi, Anda mungkin ingin log error ini
        # dan tidak membocorkan detailnya.
        raise HTTPException(status_code=503, detail="Tidak dapat terhubung ke database.")
    finally:
        if conn and conn.is_connected():
            conn.close()