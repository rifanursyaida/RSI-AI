from fastapi import FastAPI
import joblib
import numpy as np
from pydantic import BaseModel

app = FastAPI(title="Reservoir AI Engine")

# Load model
model = joblib.load("reservoir_model.pkl")

# Feature names (HARUS urut sesuai training)
feature_names = [
    "rainfall",
    "humidity",
    "temperature",
    "inflow",
    "outflow",
    "current_volume"
]


# Root endpoint (biar gak 404)
@app.get("/")
def home():
    return {"message": "Reservoir AI Engine Running 🚀"}


# Input schema
class ReservoirInput(BaseModel):
    rainfall: float
    humidity: float
    temperature: float
    inflow: float
    outflow: float
    current_volume: float


@app.post("/predict")
def predict(data: ReservoirInput):

    # Prepare input
    input_array = np.array([[
        data.rainfall,
        data.humidity,
        data.temperature,
        data.inflow,
        data.outflow,
        data.current_volume
    ]])

    # Predict
    prediction = model.predict(input_array)[0]
    predicted_volume = round(float(prediction), 2)

    # Calculate percentage relative to capacity assumption (optional logic)
    # Kita belum tahu capacity di Python, jadi risk based on raw number
    if predicted_volume > 90:
        risk = "Bahaya"
    elif predicted_volume > 75:
        risk = "Siaga"
    else:
        risk = "Aman"

    # Feature importance
    importances = model.feature_importances_
    feature_importance = dict(
        zip(feature_names, [round(float(i), 4) for i in importances])
    )

    return {
        "predicted_volume": predicted_volume,
        "risk_level": risk,
        "feature_importance": feature_importance
    }