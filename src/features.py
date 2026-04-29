import numpy as np
import pandas as pd

def add_features(df):
    """
    Engineers business features (recency, engagement ratios, price sensitivity).
    """
    df = df.copy()
    
    # 1. Engagement rate (capped at 1)
    df["engagement_rate"] = (df["active_days"] / 30.0).clip(0, 1)
    
    # 2. Usage per login
    df["usage_per_login"] = (df["monthly_usage_hours"] / (df["login_count"] + 1e-3))
    
    # 3. Support intensity (weighted sum)
    df["support_intensity"] = df["support_tickets"] + 3 * df["sla_breaches"]
    
    # 4. Email CTR (Click-Through Rate)
    df["email_ctr"] = (df["email_clicks"] / (df["email_opens"] + 1e-3))
    
    # 5. Price to tenure ratio
    df["price_to_tenure"] = df["billing_amount"] / (df["tenure_months"] + 1e-3)
    
    return df
