import pandas as pd
import numpy as np
import os

# Create mock data for Customer Churn Prediction
def generate_mock_data(n_samples=5000):
    np.random.seed(42)
    
    # Generate customer IDs
    customer_ids = [f"CUST-{i:05d}" for i in range(1, n_samples + 1)]
    
    # Generate base features
    tenure_months = np.random.uniform(1, 72, n_samples)
    plan_tier = np.random.choice(["Basic", "Pro", "Premium"], n_samples, p=[0.5, 0.3, 0.2])
    
    billing_amount = np.where(plan_tier == "Basic", np.random.normal(30, 5, n_samples),
                     np.where(plan_tier == "Pro", np.random.normal(60, 10, n_samples),
                              np.random.normal(100, 15, n_samples)))
    
    # Generate features that correlate with churn
    support_tickets = np.random.poisson(lam=1 + (72 - tenure_months)/36, size=n_samples)
    sla_breaches = np.random.poisson(lam=support_tickets * 0.2, size=n_samples)
    
    active_days = np.random.randint(0, 31, n_samples)
    login_count = active_days * np.random.randint(1, 4, n_samples)
    monthly_usage_hours = login_count * np.random.uniform(0.1, 2.0, n_samples)
    avg_session_min = np.random.uniform(5, 60, n_samples)
    
    # Categorical/Boolean features
    region = np.random.choice(["North", "South", "East", "West"], n_samples)
    is_autopay = np.random.choice([True, False], n_samples, p=[0.7, 0.3])
    is_discounted = np.random.choice([True, False], n_samples, p=[0.4, 0.6])
    has_family_bundle = np.random.choice([True, False], n_samples, p=[0.2, 0.8])
    
    # Engagement features
    promotions_redeemed = np.random.poisson(lam=0.5, size=n_samples)
    email_opens = np.random.poisson(lam=5, size=n_samples)
    email_clicks = np.random.binomial(email_opens, p=0.1)
    
    last_payment_days_ago = np.where(is_autopay, np.random.randint(1, 5, n_samples), np.random.randint(1, 30, n_samples))
    last_campaign_days_ago = np.random.randint(1, 60, n_samples)
    device_count = np.random.randint(1, 5, n_samples)
    add_on_count = np.random.randint(0, 4, n_samples)
    nps_score = np.random.randint(1, 11, n_samples)
    
    # Calculate churn probability based on some logic (to create synthetic correlation)
    churn_prob = np.zeros(n_samples)
    
    # High support tickets increases churn
    churn_prob += support_tickets * 0.05
    churn_prob += sla_breaches * 0.1
    
    # Low activity increases churn
    churn_prob += (30 - active_days) * 0.01
    
    # Low NPS increases churn
    churn_prob += (10 - nps_score) * 0.02
    
    # Not having autopay increases churn
    churn_prob += np.where(~is_autopay, 0.15, 0)
    
    # Short tenure increases churn
    churn_prob += np.where(tenure_months < 6, 0.1, 0)
    
    # Normalize and clip probability
    churn_prob = np.clip(churn_prob / churn_prob.max() * 0.7, 0.01, 0.95)
    
    # Generate binary outcome
    churned_next_cycle = np.random.binomial(1, churn_prob)
    
    # Create DataFrame
    df = pd.DataFrame({
        "customer_id": customer_ids,
        "cycle_start": "2023-01-01",
        "cycle_end": "2023-01-31",
        "billing_amount": billing_amount,
        "last_payment_days_ago": last_payment_days_ago,
        "plan_tier": plan_tier,
        "tenure_months": tenure_months,
        "monthly_usage_hours": monthly_usage_hours,
        "active_days": active_days,
        "login_count": login_count,
        "avg_session_min": avg_session_min,
        "device_count": device_count,
        "add_on_count": add_on_count,
        "support_tickets": support_tickets,
        "sla_breaches": sla_breaches,
        "promotions_redeemed": promotions_redeemed,
        "email_opens": email_opens,
        "email_clicks": email_clicks,
        "last_campaign_days_ago": last_campaign_days_ago,
        "nps_score": nps_score,
        "region": region,
        "is_autopay": is_autopay,
        "is_discounted": is_discounted,
        "has_family_bundle": has_family_bundle,
        "churned_next_cycle": churned_next_cycle
    })
    
    # Save to CSV
    os.makedirs("../data", exist_ok=True)
    df.to_csv("../data/churn_frame.csv", index=False)
    print(f"Generated {n_samples} records and saved to ../data/churn_frame.csv")
    print(f"Overall Churn Rate: {df['churned_next_cycle'].mean():.2%}")

if __name__ == "__main__":
    generate_mock_data()
