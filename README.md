# 🩺 Disease Prediction Application

## 📖 Overview
This is a full-stack Machine Learning web application designed to predict potential diseases based on user-selected symptoms. The application features a clean, single-page interface where users can choose their symptoms from a predefined list. The backend processes this data using a trained Machine Learning model to provide accurate medical insights.

## ✨ Features

**🧑‍⚕️ Disease Prediction**
- Select symptoms from list
- Predict diseases using ML model
- Top 3 predictions with probability scores

**📊 Smart Analysis**
- Disease severity prediction
- Precaution suggestions
- Confidence-based ranking

**🌐 Full Stack Syste**
- Single-page React app
- FastAPI REST backend
- Smooth API communication

**🤖 Machine Learning**
- Random Forest Classifier
- Trained on Kaggle dataset
- Symptom-based classification

---

## 🚀 Tech Stack
**Frontend:**
* React.js
* node.js
* express.js
* tailwindcss

**Backend:**
* Python
* FastAPI (for building the high-performance REST API)
* Uvicorn (ASGI server)

**Machine Learning:**
* Scikit-Learn (Random Forest Classifier)
* Pandas & NumPy (Data manipulation)
* Dataset sourced from **Kaggle**

---

## 📂 Project Structure

```text
DISEASE-PREDICTION/
├── backend/
│   ├── data/            # Contains the Kaggle dataset (CSV files)
│   ├── model/           # Saved trained model files (e.g., .pkl)
│   ├── utils/           # Helper functions (data processing, formatting)
│   └── app.py           # Main FastAPI application
├── frontend/
│   ├── public/          # Static assets (index.html, logos)
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── pages/       # Main application page(s)
│       └── services/    # API interaction logic
└── README.md

```text
---

## Run backend:

uvicorn app:app --reload

## Frontend Setup (React)
cd frontend
npm install
npm start

## 👤 Author

**Zain Ali YOUSAF** Computer Science Student at the University of Gujrat.
