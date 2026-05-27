import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib
import os

# 1. Load the data using a smart file path
print("Loading data...")

# Get the exact folder where train_model.py lives
current_dir = os.path.dirname(os.path.abspath(__file__))

# Go up one level to 'backend', then into 'data', and grab the CSV
csv_path = os.path.join(current_dir, '..', 'data', 'dataset.csv')

# Load the CSV using the new path
data = pd.read_csv(csv_path)

print("Preprocessing data...")
# 2. Isolate the Target (y)
y = data['Disease']

# 3. Process the Features (X)
symptoms_only = data.drop('Disease', axis=1)

# Stack all symptoms into one long list, strip hidden spaces, and create binary columns
X_stacked = symptoms_only.stack().str.strip()
X = pd.get_dummies(X_stacked).groupby(level=0).max().astype(int)

# Align the new binary columns with the original rows (fills 0 for empty values)
X = X.reindex(data.index, fill_value=0)

# Save the exact list of generated symptoms in the same folder as this script
symptom_list_path = os.path.join(current_dir, 'symptom_list.pkl')
print("Saving symptom list for backend...")
joblib.dump(list(X.columns), symptom_list_path)

# 4. Split the data
print("Splitting data into training and testing sets...")
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 5. Train the model
print("Training the Random Forest model... (this might take a moment)")
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 6. Test the model
predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)
print(f"Model trained successfully! Accuracy: {accuracy * 100:.2f}%")

# 7. Save the trained model in the same folder as this script
model_path = os.path.join(current_dir, 'disease_model.pkl')
print("Saving model to file...")
joblib.dump(model, model_path)
print(f"Done! Everything is saved in the 'backend/model/' directory.") 