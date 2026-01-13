"""
Basic AI Model Example - House Price Prediction
यह एक simple example है जो दिखाता है कि कैसे एक basic ML model बनाया जाता है
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
from sklearn.preprocessing import StandardScaler
import joblib
import matplotlib.pyplot as plt
import seaborn as sns

# Step 1: Data Loading
print("Step 1: Loading Data...")
# Note: आपको अपना data file provide करना होगा
# Example: data = pd.read_csv('house_prices.csv')

# For demonstration, creating sample data
np.random.seed(42)
n_samples = 1000
data = pd.DataFrame({
    'size_sqft': np.random.randint(800, 3000, n_samples),
    'bedrooms': np.random.randint(1, 5, n_samples),
    'bathrooms': np.random.randint(1, 4, n_samples),
    'age_years': np.random.randint(0, 30, n_samples),
    'location_score': np.random.uniform(1, 10, n_samples)
})

# Generate target (price) based on features
data['price'] = (
    data['size_sqft'] * 100 +
    data['bedrooms'] * 50000 +
    data['bathrooms'] * 30000 -
    data['age_years'] * 2000 +
    data['location_score'] * 10000 +
    np.random.normal(0, 20000, n_samples)
)

print(f"Data shape: {data.shape}")
print(f"\nFirst few rows:")
print(data.head())

# Step 2: Data Exploration
print("\n" + "="*50)
print("Step 2: Data Exploration...")
print(f"\nData Info:")
print(data.info())
print(f"\nData Statistics:")
print(data.describe())
print(f"\nMissing Values:")
print(data.isnull().sum())

# Step 3: Feature Selection
print("\n" + "="*50)
print("Step 3: Feature Selection...")
X = data.drop('price', axis=1)  # Features
y = data['price']  # Target variable

print(f"Features: {list(X.columns)}")
print(f"Target: price")

# Step 4: Data Preprocessing
print("\n" + "="*50)
print("Step 4: Data Preprocessing...")

# Check for missing values
if X.isnull().sum().sum() > 0:
    print("Handling missing values...")
    X = X.fillna(X.mean())

# Feature scaling (optional for tree-based models, but good practice)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
X_scaled = pd.DataFrame(X_scaled, columns=X.columns)

# Step 5: Train-Test Split
print("\n" + "="*50)
print("Step 5: Train-Test Split...")
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)

print(f"Training set: {X_train.shape[0]} samples")
print(f"Test set: {X_test.shape[0]} samples")

# Step 6: Model Training
print("\n" + "="*50)
print("Step 6: Model Training...")
model = RandomForestRegressor(
    n_estimators=100,
    max_depth=10,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)
print("Model trained successfully!")

# Step 7: Model Evaluation
print("\n" + "="*50)
print("Step 7: Model Evaluation...")

# Predictions
y_train_pred = model.predict(X_train)
y_test_pred = model.predict(X_test)

# Metrics
train_mse = mean_squared_error(y_train, y_train_pred)
test_mse = mean_squared_error(y_test, y_test_pred)
train_rmse = np.sqrt(train_mse)
test_rmse = np.sqrt(test_mse)
train_r2 = r2_score(y_train, y_train_pred)
test_r2 = r2_score(y_test, y_test_pred)

print(f"\nTraining Metrics:")
print(f"  RMSE: {train_rmse:.2f}")
print(f"  R² Score: {train_r2:.4f}")

print(f"\nTest Metrics:")
print(f"  RMSE: {test_rmse:.2f}")
print(f"  R² Score: {test_r2:.4f}")

# Feature Importance
print("\n" + "="*50)
print("Feature Importance:")
feature_importance = pd.DataFrame({
    'feature': X.columns,
    'importance': model.feature_importances_
}).sort_values('importance', ascending=False)

print(feature_importance)

# Step 8: Visualization
print("\n" + "="*50)
print("Step 8: Creating Visualizations...")

# Create plots
fig, axes = plt.subplots(2, 2, figsize=(15, 12))

# 1. Actual vs Predicted
axes[0, 0].scatter(y_test, y_test_pred, alpha=0.5)
axes[0, 0].plot([y_test.min(), y_test.max()], 
                [y_test.min(), y_test.max()], 'r--', lw=2)
axes[0, 0].set_xlabel('Actual Price')
axes[0, 0].set_ylabel('Predicted Price')
axes[0, 0].set_title('Actual vs Predicted Prices')
axes[0, 0].grid(True)

# 2. Residuals Plot
residuals = y_test - y_test_pred
axes[0, 1].scatter(y_test_pred, residuals, alpha=0.5)
axes[0, 1].axhline(y=0, color='r', linestyle='--')
axes[0, 1].set_xlabel('Predicted Price')
axes[0, 1].set_ylabel('Residuals')
axes[0, 1].set_title('Residuals Plot')
axes[0, 1].grid(True)

# 3. Feature Importance
axes[1, 0].barh(feature_importance['feature'], 
                feature_importance['importance'])
axes[1, 0].set_xlabel('Importance')
axes[1, 0].set_title('Feature Importance')
axes[1, 0].grid(True, axis='x')

# 4. Error Distribution
axes[1, 1].hist(residuals, bins=30, edgecolor='black')
axes[1, 1].set_xlabel('Residuals')
axes[1, 1].set_ylabel('Frequency')
axes[1, 1].set_title('Error Distribution')
axes[1, 1].grid(True, axis='y')

plt.tight_layout()
plt.savefig('model_evaluation.png', dpi=300, bbox_inches='tight')
print("Visualizations saved as 'model_evaluation.png'")

# Step 9: Save Model
print("\n" + "="*50)
print("Step 9: Saving Model...")
joblib.dump(model, 'trained_model.pkl')
joblib.dump(scaler, 'scaler.pkl')
print("Model saved as 'trained_model.pkl'")
print("Scaler saved as 'scaler.pkl'")

# Step 10: Example Prediction
print("\n" + "="*50)
print("Step 10: Example Prediction...")
example_house = pd.DataFrame({
    'size_sqft': [1500],
    'bedrooms': [3],
    'bathrooms': [2],
    'age_years': [5],
    'location_score': [7.5]
})

# Scale the example
example_scaled = scaler.transform(example_house)
predicted_price = model.predict(example_scaled)[0]

print(f"\nExample House Features:")
print(example_house.iloc[0])
print(f"\nPredicted Price: ${predicted_price:,.2f}")

print("\n" + "="*50)
print("✅ Model Training Complete!")
print("="*50)
