
from flask import Flask, render_template, jsonify, request
import sqlite3

app = Flask(__name__)

DATABASE = "team.db"


# Database connection
def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


# Create database and sample members
def init_db():
    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            available INTEGER NOT NULL DEFAULT 0
        )
    """)

    count = conn.execute(
        "SELECT COUNT(*) FROM members"
    ).fetchone()[0]

    if count == 0:
        members = [
            ("Rahul", "Frontend Developer", 1),
            ("Priya", "Backend Developer", 1),
            ("Arjun", "UI Designer", 0),
            ("Sneha", "Python Developer", 1),
            ("Kiran", "Tester", 0),
            ("Anjali", "Project Manager", 1),
            ("Vijay", "Full Stack Developer", 0)
        ]

        conn.executemany(
            "INSERT INTO members (name, role, available) VALUES (?, ?, ?)",
            members
        )

    conn.commit()
    conn.close()


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Get all members
@app.route("/members", methods=["GET"])
def get_members():
    conn = get_db()
    members = conn.execute(
        "SELECT * FROM members ORDER BY id"
    ).fetchall()
    conn.close()

    return jsonify([dict(member) for member in members])


# Update member availability
@app.route("/members/<int:member_id>", methods=["PATCH"])
def update_member(member_id):
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request"}), 400

    available = data.get("available")

    if type(available) is not bool:
        return jsonify({"error": "Availability must be true or false"}), 400

    conn = get_db()

    member = conn.execute(
        "SELECT * FROM members WHERE id = ?",
        (member_id,)
    ).fetchone()

    if member is None:
        conn.close()
        return jsonify({"error": "Member not found"}), 404

    conn.execute(
        "UPDATE members SET available = ? WHERE id = ?",
        (int(available), member_id)
    )

    conn.commit()

    updated = conn.execute(
        "SELECT * FROM members WHERE id = ?",
        (member_id,)
    ).fetchone()

    conn.close()

    return jsonify(dict(updated))


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
