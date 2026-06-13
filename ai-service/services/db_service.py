import os
import psycopg2
import psycopg2.extras
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")


def get_connection():
    return psycopg2.connect(DATABASE_URL)


def get_similar_complaints(description, limit=5):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                "SELECT * FROM complaints WHERE description ILIKE %s LIMIT %s",
                (f"%{description}%", limit),
            )
            return [dict(row) for row in cur.fetchall()]
    finally:
        conn.close()


def get_complaint_stats_by_floor(hostel_code):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                "SELECT floor, COUNT(*) as count FROM complaints WHERE hostel_code = %s GROUP BY floor",
                (hostel_code,),
            )
            return [dict(row) for row in cur.fetchall()]
    finally:
        conn.close()


def get_occupancy_data():
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                "SELECT hostel_code, COUNT(*) as total_rooms, SUM(CASE WHEN occupied THEN 1 ELSE 0 END) as occupied_rooms FROM rooms GROUP BY hostel_code"
            )
            return [dict(row) for row in cur.fetchall()]
    finally:
        conn.close()


def get_recent_gate_logs(limit=50):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                "SELECT * FROM gate_logs ORDER BY scanned_at DESC LIMIT %s",
                (limit,),
            )
            return [dict(row) for row in cur.fetchall()]
    finally:
        conn.close()


def get_gate_pass_by_token(token):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                "SELECT * FROM gate_passes WHERE qr_token = %s", (token,)
            )
            row = cur.fetchone()
            return dict(row) if row else {}
    finally:
        conn.close()
