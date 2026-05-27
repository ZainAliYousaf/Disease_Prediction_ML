def apply_rules(user_symptoms, ml_prediction, confidence):
    symptoms = set(user_symptoms)

    # Only apply rules if confidence is low (<50%)
    if confidence >= 50:
        return ml_prediction

    # Respiratory patterns
    if {"high_fever", "cough", "chills"}.issubset(symptoms):
        return "Common Cold"

    if {"cough", "breathlessness", "chest_pain"}.issubset(symptoms):
        return "Pneumonia"

    # Digestive patterns
    if {"vomiting", "stomach_pain", "indigestion"}.issubset(symptoms):
        return "Gastroenteritis"

    if {"acidity", "indigestion", "stomach_pain"}.issubset(symptoms):
        return "GERD"

    # Malaria / Dengue patterns
    if {"high_fever", "sweating", "headache"}.issubset(symptoms):
        return "Malaria"

    if {"high_fever", "joint_pain", "skin_rash"}.issubset(symptoms):
        return "Dengue"

    # Default → return ML result
    return ml_prediction