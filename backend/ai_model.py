import joblib

# Load the trained ML model
model = joblib.load("symptom_model.pkl")

# Load the TF-IDF vectorizer
vectorizer = joblib.load("tfidf_vectorizer.pkl")


def analyze_symptoms(symptoms, severity):

    # Convert the patient's symptoms into numbers
    symptoms_tfidf = vectorizer.transform([symptoms])

    # Predict the possible condition
    prediction = model.predict(symptoms_tfidf)

    possible_condition = prediction[0]

    # Give basic safety guidance based on severity
    if severity == "Severe":
        advice = (
            "Your symptoms are marked as severe. "
            "Please seek medical attention promptly."
        )
    else:
        advice = (
            "This is a preliminary prediction based on the symptoms entered. "
            "Please consult a qualified healthcare professional for proper evaluation."
        )

    return {
        "possible_condition": possible_condition,
        "advice": advice,
        "note": (
            "This ML result is for preliminary health guidance only "
            "and is not a medical diagnosis."
        )
    }