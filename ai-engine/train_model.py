import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
import joblib

# Simulasi dataset
np.random.seed(42)

data_size = 1000

data = pd.DataFrame({
    "rainfall": np.random.uniform(0, 50, data_size),
    "humidity": np.random.uniform(40, 100, data_size),
    "temperature": np.random.uniform(20, 35, data_size),
    "inflow": np.random.uniform(50, 200, data_size),
    "outflow": np.random.uniform(30, 150, data_size),
    "current_volume": np.random.uniform(50, 100, data_size)
})

# Rumus semi-realistis
data["future_volume"] = (
    data["current_volume"]
    + data["inflow"] * 0.05
    - data["outflow"] * 0.04
    + data["rainfall"] * 0.1
)

X = data.drop("future_volume", axis=1)
y = data["future_volume"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

model = RandomForestRegressor(n_estimators=100)
model.fit(X_train, y_train)

joblib.dump(model, "reservoir_model.pkl")

print("Model trained and saved!")