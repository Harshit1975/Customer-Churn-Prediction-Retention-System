import optuna
import pandas as pd
import numpy as np
import os
import joblib
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.calibration import CalibratedClassifierCV
from sklearn.metrics import average_precision_score, roc_auc_score
from xgboost import XGBClassifier
from features import add_features
from pipeline import pre

def train_and_tune():
    parquet_path = os.path.join("..", "data", "churn_frame.parquet")
    df = add_features(pd.read_parquet(parquet_path))
    
    X = df.drop(columns=["churned_next_cycle", "cycle_start", "cycle_end", "customer_id"])
    y = df["churned_next_cycle"]
    
    Xtr, Xva, ytr, yva = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
    
    pos_weight = ytr.value_counts()[0] / ytr.value_counts()[1] if len(ytr.value_counts()) > 1 else 1.0
    
    def objective(trial):
        params = {
            "n_estimators": trial.suggest_int("n_estimators", 50, 200),
            "max_depth": trial.suggest_int("max_depth", 3, 6),
            "learning_rate": trial.suggest_float("lr", 0.05, 0.2, log=True),
            "subsample": trial.suggest_float("subsample", 0.7, 1.0),
            "colsample_bytree": trial.suggest_float("colsample_bytree", 0.7, 1.0),
            "scale_pos_weight": pos_weight,
            "random_state": 42,
            "n_jobs": -1
        }
        
        pipe = Pipeline([
            ("pre", pre), 
            ("clf", XGBClassifier(**params))
        ])
        
        pipe.fit(Xtr, ytr)
        p = pipe.predict_proba(Xva)[:, 1]
        return average_precision_score(yva, p)

    print("Starting Optuna optimization...")
    # Using small n_trials for fast execution in demo
    study = optuna.create_study(direction="maximize")
    study.optimize(objective, n_trials=5)
    
    best = study.best_params
    print(f"Best params: {best}")
    
    print("Training final calibrated model...")
    best["scale_pos_weight"] = pos_weight
    best["random_state"] = 42
    best["n_jobs"] = -1
    
    final_pipe = Pipeline([
        ("pre", pre), 
        ("clf", XGBClassifier(**best))
    ])
    
    # Isotonic calibration requires enough data, we use 3-fold CV
    cal = CalibratedClassifierCV(final_pipe, method="isotonic", cv=3)
    cal.fit(Xtr, ytr)
    
    # Evaluate
    p = cal.predict_proba(Xva)[:, 1]
    print(f"Final Validation ROC-AUC: {roc_auc_score(yva, p):.4f}")
    print(f"Final Validation PR-AUC: {average_precision_score(yva, p):.4f}")
    
    # Save Model
    os.makedirs("../models", exist_ok=True)
    model_path = "../models/churn_calibrated.joblib"
    joblib.dump(cal, model_path)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    train_and_tune()
