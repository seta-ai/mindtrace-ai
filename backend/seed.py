
import sqlite3
from database import get_connection

concepts = [
    "Neurons",
    "Weights and Biases",
    "Activation Functions",
    "Hidden Layers",
    "Forward Propagation"
]

questions = [
    (1, "What is the main role of a neuron in a neural network?",
     "process information"),

    (2, "What does a weight determine in a neural network?",
     "importance of an input"),

    (3, "What is the purpose of an activation function?",
     "introduce non-linearity"),

    (4, "What is a hidden layer?",
     "layer between input and output"),

    (5, "What is forward propagation?",
     "passing information from input to output")
]

connection = get_connection()
cursor = connection.cursor()

for concept in concepts:
    cursor.execute(
        "INSERT OR IGNORE INTO concepts (concept_name) VALUES (?)",
        (concept,)
    )

for concept_id, question, answer in questions:
    cursor.execute(
        """
        INSERT INTO questions
        (concept_id, question_text, correct_answer)
        VALUES (?, ?, ?)
        """,
        (concept_id, question, answer)
    )

connection.commit()
connection.close()

print("Diagnostic questions added successfully!")
