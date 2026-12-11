
from database import get_connection

connection = get_connection()
cursor = connection.cursor()

cursor.execute("""
    UPDATE questions
    SET question_text = ?,
        correct_answer = ?
    WHERE question_id = 2
""", (
    "Imagine a neural network has a connection with a weight of 0.5. What happens if that weight increases to 0.9?",
    "The connection has a stronger influence on the weighted sum."
))

connection.commit()

print("Updated questions:", cursor.rowcount)

connection.close()
