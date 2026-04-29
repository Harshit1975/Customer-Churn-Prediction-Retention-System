import os
import joblib
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Customer Churn Prediction API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model on startup
import sys
sys.path.append(os.path.join(os.path.dirname(__file__), "src"))

model_path = os.path.join(os.path.dirname(__file__), "models", "churn_calibrated.joblib")
model = None
try:
    model = joblib.load(model_path)
    print(f"Model loaded successfully from {model_path}")
except Exception as e:
    print(f"Warning: Model not found or failed to load at {model_path}. Error: {e}")

class Customer(BaseModel):
    billing_amount: float
    last_payment_days_ago: float
    plan_tier: str
    tenure_months: float
    monthly_usage_hours: float
    active_days: float
    login_count: float
    avg_session_min: float
    device_count: float
    add_on_count: float
    support_tickets: float
    sla_breaches: float
    promotions_redeemed: float
    email_opens: float
    email_clicks: float
    last_campaign_days_ago: float
    nps_score: float
    region: str
    is_autopay: bool
    is_discounted: bool
    has_family_bundle: bool

@app.post("/score")
def score(c: Customer):
    if not model:
        return {"error": "Model not loaded"}
    
    # Convert input to DataFrame instead of list of dicts to preserve column names
    import pandas as pd
    from features import add_features
    
    df = pd.DataFrame([c.model_dump()])
    df = add_features(df)
    
    # Predict
    p = float(model.predict_proba(df)[0, 1])
    segment = "high" if p >= 0.5 else "med" if p >= 0.25 else "low"
    
    # Action logic
    action = "Retention Offer"
    if p >= 0.5 and c.tenure_months < 3:
        action = "Onboarding Coach Call"
    elif p >= 0.5 and c.billing_amount > 100:
        action = "Plan Right-Size + Target Discount"
    elif c.support_tickets > 3:
        action = "Priority Ticket & Apology Credit"
    elif not c.is_autopay:
        action = "Autopay Incentive"
        
    return {
        "churn_prob": p,
        "segment": segment,
        "recommended_action": action
    }

@app.post("/explain")
def explain(c: Customer):
    # Lightweight placeholder for explanations
    # For full detail, SHAP would be integrated here
    return {
        "top_factors_hint": [
            "engagement_rate",
            "support_intensity",
            "is_autopay",
            "tenure_months",
            "price_to_tenure"
        ]
    }

@app.get("/api/topk")
def top_k_mock():
    # This endpoint mocks a database query of top K at-risk customers
    # In a real system, this would query the data warehouse / CRM
    return [
        {"id": "CUST-9012", "p": 0.85, "plan": "Premium", "action": "Priority Support Callback"},
        {"id": "CUST-4521", "p": 0.72, "plan": "Basic", "action": "Onboarding Coach Call"},
        {"id": "CUST-1198", "p": 0.65, "plan": "Pro", "action": "Plan Right-Size + 20% Discount"},
        {"id": "CUST-3345", "p": 0.58, "plan": "Basic", "action": "Autopay Incentive"},
        {"id": "CUST-7721", "p": 0.45, "plan": "Premium", "action": "Re-activation Campaign"},
    ]

@app.post("/api/trigger")
def trigger_action(req: dict):
    # Mocking triggering an action in a CRM
    customer_id = req.get("id")
    action = req.get("action")
    print(f"Triggered action '{action}' for customer {customer_id}")
    return {"status": "success", "message": f"Action triggered for {customer_id}"}
