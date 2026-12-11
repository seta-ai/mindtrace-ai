def detect_misconception(answer, reasoning):

    answer = answer.lower().strip()
    reasoning = reasoning.lower().strip()

    text = answer + " " + reasoning

    if "weaker" in text or "reduces the influence" in text:
        misconception = "Increasing a weight reduces its influence."
        feedback = "A larger positive weight increases the input's contribution to the weighted sum."

    elif "changes the input" in text or "changes the input value" in text:
        misconception = "A weight changes the original input value."
        feedback = "A weight multiplies the input. It changes the input's contribution, not the original input itself."

    elif "always increases" in text or "always makes the output larger" in text:
        misconception = "Increasing a weight always increases the output."
        feedback = "The effect depends on the input's sign. For a negative input, increasing a positive weight makes its contribution more negative."

    else:
        return {
            "detected": False,
            "misconception": None,
            "feedback": "No known misconception detected. Further analysis may be needed."
        }

    return {
        "detected": True,
        "misconception": misconception,
        "feedback": feedback
    }

if __name__ == "__main__":

    test_cases = [
        (
            "The connection becomes weaker",
            "A larger weight reduces the influence."
        ),
        (
            "The input changes",
            "Increasing the weight changes the input value."
        ),
        (
            "The output always gets larger",
            "A larger weight always increases the output."
        )
    ]

    for answer, reasoning in test_cases:
        result = detect_misconception(answer, reasoning)

        print("\nStudent answer:", answer)
        print("Result:", result)