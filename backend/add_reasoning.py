
from database import get_connection

connection = get_connection()
cursor = connection.cursor()

cursor.execute("PRAGMA table_info(responses)")
columns = [row["name"] for row in cursor.fetchall()]

if "reasoning" not in columns:
    cursor.execute("""
        ALTER TABLE responses
        ADD COLUMN reasoning TEXT NOT NULL DEFAULT ''
    """)
    print("Reasoning column added successfully!")
else:
    print("Reasoning column already exists.")

connection.commit()
connection.close()
