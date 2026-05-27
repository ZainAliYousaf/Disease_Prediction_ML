import pandas as pd
import joblib
import os

# 1. Setup file paths
current_dir = os.path.dirname(os.path.abspath(__file__))
csv_path = os.path.join(current_dir, '..', 'data', 'dataset.csv')
symptoms_path = os.path.join(current_dir, 'symptom_list.pkl')

# 2. Load the data
data = pd.read_csv(csv_path)

# 3. Print Unique Diseases
print("\n=== LIST OF ALL DISEASES ===")
diseases = data['Disease'].unique()
for disease in diseases:
    print(f"- {disease}")

# 4. Print Unique Symptoms (loading from the file we generated earlier)
print("\n=== LIST OF ALL SYMPTOMS ===")
try:
    symptoms = joblib.load(symptoms_path)
    for symptom in symptoms:
        print(f"- {symptom}")
except FileNotFoundError:
    print("Could not find symptom_list.pkl. Make sure you ran train_model.py first!")