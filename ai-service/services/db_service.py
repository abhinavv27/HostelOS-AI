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


def get_complaint_analytics(hostel_code, month, year):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                """SELECT category, COUNT(*) as count FROM complaints
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM created_at) = %s
                   AND EXTRACT(YEAR FROM created_at) = %s
                   GROUP BY category""",
                (hostel_code, month, year),
            )
            by_category = {row["category"]: row["count"] for row in cur.fetchall()}

            cur.execute(
                """SELECT priority, COUNT(*) as count FROM complaints
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM created_at) = %s
                   AND EXTRACT(YEAR FROM created_at) = %s
                   GROUP BY priority""",
                (hostel_code, month, year),
            )
            by_priority = {row["priority"]: row["count"] for row in cur.fetchall()}

            cur.execute(
                """SELECT status, COUNT(*) as count FROM complaints
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM created_at) = %s
                   AND EXTRACT(YEAR FROM created_at) = %s
                   GROUP BY status""",
                (hostel_code, month, year),
            )
            by_status = {row["status"]: row["count"] for row in cur.fetchall()}

            cur.execute(
                """SELECT COUNT(*) as total FROM complaints
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM created_at) = %s
                   AND EXTRACT(YEAR FROM created_at) = %s""",
                (hostel_code, month, year),
            )
            total = cur.fetchone()["total"]

            return {"by_category": by_category, "by_priority": by_priority, "by_status": by_status, "total": total}
    finally:
        conn.close()


def get_leave_analytics(hostel_code, month, year):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                """SELECT status, COUNT(*) as count FROM leave_requests
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM created_at) = %s
                   AND EXTRACT(YEAR FROM created_at) = %s
                   GROUP BY status""",
                (hostel_code, month, year),
            )
            by_status = {row["status"]: row["count"] for row in cur.fetchall()}

            cur.execute(
                """SELECT AVG(duration) as avg_duration, COUNT(*) as total FROM leave_requests
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM created_at) = %s
                   AND EXTRACT(YEAR FROM created_at) = %s""",
                (hostel_code, month, year),
            )
            row = cur.fetchone()
            return {
                "by_status": by_status,
                "avg_duration_days": round(float(row["avg_duration"]), 2) if row["avg_duration"] else 0,
                "total": row["total"],
            }
    finally:
        conn.close()


def get_visitor_analytics(hostel_code, month, year):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                """SELECT status, COUNT(*) as count FROM visitors
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM visit_date) = %s
                   AND EXTRACT(YEAR FROM visit_date) = %s
                   GROUP BY status""",
                (hostel_code, month, year),
            )
            by_status = {row["status"]: row["count"] for row in cur.fetchall()}

            cur.execute(
                """SELECT COUNT(*) as total FROM visitors
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM visit_date) = %s
                   AND EXTRACT(YEAR FROM visit_date) = %s""",
                (hostel_code, month, year),
            )
            total = cur.fetchone()["total"]

            return {"by_status": by_status, "total": total}
    finally:
        conn.close()


def get_billing_analytics(hostel_code, month, year):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                """SELECT bill_type, SUM(amount) as total, COUNT(*) as count FROM bills
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM due_date) = %s
                   AND EXTRACT(YEAR FROM due_date) = %s
                   GROUP BY bill_type""",
                (hostel_code, month, year),
            )
            by_type = {row["bill_type"]: {"total": float(row["total"]), "count": row["count"]} for row in cur.fetchall()}

            cur.execute(
                """SELECT COALESCE(SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END), 0) as paid,
                          COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0) as pending,
                          COALESCE(SUM(CASE WHEN status = 'overdue' THEN amount ELSE 0 END), 0) as overdue,
                          COALESCE(SUM(amount), 0) as total_amount
                   FROM bills
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM due_date) = %s
                   AND EXTRACT(YEAR FROM due_date) = %s""",
                (hostel_code, month, year),
            )
            row = cur.fetchone()
            return {
                "total_amount": float(row["total_amount"]),
                "paid_amount": float(row["paid"]),
                "pending_amount": float(row["pending"]),
                "overdue_amount": float(row["overdue"]),
                "by_type": by_type,
            }
    finally:
        conn.close()


def get_mess_analytics(hostel_code, month, year):
    conn = get_connection()
    try:
        with conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
            cur.execute(
                """SELECT meal_type, AVG(rating) as avg_rating, COUNT(*) as count FROM mess_feedback
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM created_at) = %s
                   AND EXTRACT(YEAR FROM created_at) = %s
                   GROUP BY meal_type""",
                (hostel_code, month, year),
            )
            by_meal_type = {row["meal_type"]: {"avg_rating": round(float(row["avg_rating"]), 2), "count": row["count"]} for row in cur.fetchall()}

            cur.execute(
                """SELECT AVG(rating) as avg_rating, COUNT(*) as total_responses FROM mess_feedback
                   WHERE hostel_code = %s AND EXTRACT(MONTH FROM created_at) = %s
                   AND EXTRACT(YEAR FROM created_at) = %s""",
                (hostel_code, month, year),
            )
            row = cur.fetchone()
            return {
                "avg_rating": round(float(row["avg_rating"]), 2) if row["avg_rating"] else 0,
                "by_meal_type": by_meal_type,
                "total_responses": row["total_responses"],
            }
    finally:
        conn.close()
