
import sqlite3

DATABASE_NAME = "mindtrace.db"


def get_connection():
    connection = sqlite3.connect(DATABASE_NAME)
    connection.row_factory = sqlite3.Row
    return connection


def create_tables():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS students (
            student_id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS concepts (
            concept_id INTEGER PRIMARY KEY AUTOINCREMENT,
            concept_name TEXT NOT NULL UNIQUE
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS questions (
            question_id INTEGER PRIMARY KEY AUTOINCREMENT,
            concept_id INTEGER NOT NULL,
            question_text TEXT NOT NULL,
            correct_answer TEXT NOT NULL,
            FOREIGN KEY (concept_id) REFERENCES concepts(concept_id)
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS responses (
            response_id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER NOT NULL,
            question_id INTEGER NOT NULL,
            student_answer TEXT NOT NULL,
            is_correct INTEGER NOT NULL,
            FOREIGN KEY (student_id) REFERENCES students(student_id),
            FOREIGN KEY (question_id) REFERENCES questions(question_id)
        )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS student_mastery (
        mastery_id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL,
        concept_id INTEGER NOT NULL,
        mastery_probability REAL NOT NULL,
        FOREIGN KEY (student_id) REFERENCES students(student_id),
        FOREIGN KEY (concept_id) REFERENCES concepts(concept_id),
        UNIQUE(student_id, concept_id)
    )
""")

    connection.commit()
    connection.close()

def get_mastery(student_id, concept_id):

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        SELECT mastery_probability
        FROM student_mastery
        WHERE student_id = ? AND concept_id = ?
    """, (student_id, concept_id))

    result = cursor.fetchone()
    connection.close()

    if result is None:
        return None

    return result["mastery_probability"]


def save_mastery(student_id, concept_id, mastery_probability):

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO student_mastery
        (student_id, concept_id, mastery_probability)
        VALUES (?, ?, ?)
        ON CONFLICT(student_id, concept_id)
        DO UPDATE SET mastery_probability = excluded.mastery_probability
    """, (student_id, concept_id, mastery_probability))

    connection.commit()
    connection.close()

if __name__ == "__main__":
    create_tables()
    print("MINDTRACE database created successfully!")
