
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import get_connection, create_tables, get_mastery, save_mastery
from misconception_detector import detect_misconception
from knowledge_tracing import INITIAL_MASTERY, predict_mastery
app = FastAPI(
    title="MINDTRACE AI",
    description="An intelligent learning and diagnostic platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

create_tables()


class AnswerSubmission(BaseModel):
    student_id: int
    question_id: int
    student_answer: str
    reasoning: str


@app.get("/")
def home():
    return {
        "message": "Welcome to MINDTRACE AI!",
        "status": "Backend is running"
    }


@app.get("/questions")
def get_questions():
    connection = get_connection()

    cursor = connection.cursor()
    cursor.execute("""
        SELECT question_id, concept_id, question_text
        FROM questions
    """)

    questions = [dict(row) for row in cursor.fetchall()]
    connection.close()

    return questions



@app.post("/submit-answer")
def submit_answer(submission: AnswerSubmission):

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT correct_answer, concept_id FROM questions WHERE question_id = ?",
        (submission.question_id,)
    )

    question = cursor.fetchone()

    if question is None:
        connection.close()
        raise HTTPException(status_code=404, detail="Question not found")

    correct_answer = question["correct_answer"].lower()
    student_answer = submission.student_answer.lower()

    is_correct = student_answer.strip() == correct_answer.strip()

    concept_id = question["concept_id"]

    current_mastery = get_mastery(
        submission.student_id,
        concept_id
    )

    if current_mastery is None:
        current_mastery = INITIAL_MASTERY

    new_mastery = predict_mastery(
        current_mastery,
        is_correct
    )

    save_mastery(
        submission.student_id,
        concept_id,
        new_mastery
    )

    diagnosis = detect_misconception(
        submission.student_answer,
        submission.reasoning
    )

    cursor.execute(
        """
        INSERT INTO responses
        (student_id, question_id, student_answer, is_correct, reasoning)
        VALUES (?, ?, ?, ?, ?)
        """,
        (
            submission.student_id,
            submission.question_id,
            submission.student_answer,
            int(is_correct),
            submission.reasoning
        )
    )

    connection.commit()
    connection.close()

    return {
        "question_id": submission.question_id,
        "student_answer": submission.student_answer,
        "correct": is_correct,
        "diagnosis": diagnosis,
        "mastery_probability": new_mastery
    }
