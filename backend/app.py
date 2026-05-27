from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from utils.disease_info import disease_info
from utils.rules import apply_rules
from pydantic import BaseModel
import joblib
import pandas as pd
import os

app = FastAPI()

# 1. Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Paths
current_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(current_dir, 'model', 'disease_model.pkl')
symptoms_path = os.path.join(current_dir, 'model', 'symptom_list.pkl')

# 3. Load model
print("Booting up API and loading model...")
try:
    model = joblib.load(model_path)
    symptom_list = joblib.load(symptoms_path)
    print("Model and symptoms loaded successfully!")
except Exception as e:
    print(f"Error loading model files: {e}")

# 4. Request schema
class SymptomData(BaseModel):
    symptoms: list[str]

# 5. Predict endpoint
@app.post('/predict')
async def predict(data: SymptomData):
    user_symptoms = data.symptoms

    if not user_symptoms:
        raise HTTPException(status_code=400, detail="No symptoms provided.")

    try:
        # Create input vector
        input_data = {symptom: 0 for symptom in symptom_list}

        # Validate + set symptoms
        for symptom in user_symptoms:
            if symptom not in input_data:
                raise HTTPException(status_code=400, detail=f"Invalid symptom: {symptom}")
            input_data[symptom] = 1

        # Convert to DataFrame
        input_df = pd.DataFrame([input_data])

        # Get probabilities
        probs = model.predict_proba(input_df)[0]
        classes = model.classes_

        # Combine + sort
        disease_probs = list(zip(classes, probs))
        disease_probs.sort(key=lambda x: x[1], reverse=True)

        # Top 3
        top_3 = [
            {"disease": d, "probability": round(p * 100, 2)}
            for d, p in disease_probs[:3]
        ]

        # ML prediction
        predicted = top_3[0]["disease"].strip()
        confidence = top_3[0]["probability"]

        # ✅ Apply hybrid logic
        final_prediction = apply_rules(user_symptoms, predicted, confidence)

        # Get disease info
        info = disease_info.get(final_prediction, {
            "description": "No description available.",
            "severity": "Unknown"
        })

        # Final response
        return {
            "success": True,
            "predicted_disease": final_prediction,
            "confidence": confidence,
            "top_predictions": top_3,
            "description": info["description"],
            "severity": info["severity"]
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))