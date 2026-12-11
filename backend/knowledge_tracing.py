# Bayesian Knowledge Tracing parameters

INITIAL_MASTERY = 0.30

LEARNING_RATE = 0.20

GUESS_PROBABILITY = 0.20

SLIP_PROBABILITY = 0.10

def update_mastery(mastery, correct):

    if correct:
        likelihood_known = 1 - SLIP_PROBABILITY
        likelihood_unknown = GUESS_PROBABILITY

    else:
        likelihood_known = SLIP_PROBABILITY
        likelihood_unknown = 1 - GUESS_PROBABILITY

    numerator = mastery * likelihood_known

    denominator = (
        numerator
        + (1 - mastery) * likelihood_unknown
    )

    updated_mastery = numerator / denominator

    return updated_mastery

def apply_learning(mastery):

    updated_mastery = mastery + (
        (1 - mastery) * LEARNING_RATE
    )

    return updated_mastery

def predict_mastery(mastery, correct):

    mastery_after_answer = update_mastery(
        mastery,
        correct
    )

    mastery_after_learning = apply_learning(
        mastery_after_answer
    )

    return mastery_after_learning

if __name__ == "__main__":

    mastery = INITIAL_MASTERY

    answers = [True, False, True, True, False]

    print("Initial mastery:", mastery)

    for attempt, correct in enumerate(answers, start=1):

        mastery = predict_mastery(mastery, correct)

        print(
            f"After attempt {attempt}: "
            f"{mastery:.2%} "
            f"({'Correct' if correct else 'Incorrect'})"
        )