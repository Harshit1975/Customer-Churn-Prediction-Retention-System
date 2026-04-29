import pandas as pd
import os

SCHEMA = {
    "customer_id": "string",
    "cycle_start": "string",
    "cycle_end": "string",
    "billing_amount": "float64",
    "last_payment_days_ago": "float64",
    "plan_tier": "category",
    "tenure_months": "float64",
    "monthly_usage_hours": "float64",
    "active_days": "float64",
    "login_count": "float64",
    "avg_session_min": "float64",
    "device_count": "float64",
    "add_on_count": "float64",
    "support_tickets": "float64",
    "sla_breaches": "float64",
    "promotions_redeemed": "float64",
    "email_opens": "float64",
    "email_clicks": "float64",
    "last_campaign_days_ago": "float64",
    "nps_score": "float64",
    "region": "category",
    "is_autopay": "bool",
    "is_discounted": "bool",
    "has_family_bundle": "bool",
    "churned_next_cycle": "int64"
}

def ingest_data():
    csv_path = os.path.join("..", "data", "churn_frame.csv")
    parquet_path = os.path.join("..", "data", "churn_frame.parquet")
    
    print(f"Loading data from {csv_path}...")
    df = pd.read_csv(csv_path).astype(SCHEMA)
    
    print(f"Saving to Parquet format at {parquet_path}...")
    df.to_parquet(parquet_path)
    
    print(f"Data ingested successfully.")
    print(f"Shape: {df.shape}")
    print(f"Churn Rate: {df.churned_next_cycle.mean():.2%}")

if __name__ == "__main__":
    ingest_data()
