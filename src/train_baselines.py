import pandas as pd
import numpy as np
import os
from sklearn.model_selection import TimeSeriesSplit
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from features import add_features
from pipeline import pre

def train_baselines():
    parquet_path = os.path.join("..", "data", "churn_frame.parquet")
    if not os.path.exists(parquet_path):
        print(f"File {parquet_path} not found. Please generate and ingest data first.")
        return
        
    df = pd.read_parquet(parquet_path)
    df = add_features(df)
    
    X = df.drop(columns=["churned_next_cycle", "cycle_start", "cycle_end", "customer_id"])
    y = df["churned_next_cycle"]
    
    tscv = TimeSeriesSplit(n_splits=5)
    
    logit = Pipeline([
        ("pre", pre), 
        ("clf", LogisticRegression(max_iter=500, class_weight="balanced"))
    ])
    
    rf = Pipeline([
        ("pre", pre), 
        ("clf", RandomForestClassifier(n_estimators=100, class_weight="balanced", random_state=42))
    ])
    
    def cv_metric(model):
        from sklearn.metrics import average_precision_score
        scores = []
        for tr, va in tscv.split(X):
            model.fit(X.iloc[tr], y.iloc[tr])
            p = model.predict_proba(X.iloc[va])[:, 1]
            scores.append(average_precision_score(y.iloc[va], p))
        return np.mean(scores)
        
    print("Training LogReg...")
    print(f"LogReg PR-AUC: {cv_metric(logit):.4f}")
    
    print("Training Random Forest...")
    print(f"RF PR-AUC: {cv_metric(rf):.4f}")

if __name__ == "__main__":
    train_baselines()
