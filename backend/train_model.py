import joblib
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import pandas as pd

# Load the dataset
df = pd.read_csv("Symptom2Disease.csv")

# Keep only the columns we need
df = df[["text", "label"]]

print("Dataset loaded successfully!")
print(df.head())
print("Total records:", len(df))
print("Total conditions:", df["label"].nunique())

# Separate symptoms and conditions
X = df["text"]
y = df["label"]

# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

print("Training records:", len(X_train))
print("Testing records:", len(X_test))

# Convert symptom text into numerical features
vectorizer = TfidfVectorizer()

X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

print("Text converted into numerical features!")
print("Training features:", X_train_tfidf.shape)

# Create the machine learning model
model = LogisticRegression(max_iter=1000)

# Train the model
model.fit(X_train_tfidf, y_train)

print("Machine learning model trained successfully!")

# Test the model
accuracy = model.score(X_test_tfidf, y_test)

print("Model accuracy:", accuracy)
print("Model accuracy percentage:", accuracy * 100, "%")

# Save the trained model and vectorizer
joblib.dump(model, "symptom_model.pkl")
joblib.dump(vectorizer, "tfidf_vectorizer.pkl")

print("Model saved successfully!")