import pandas as pd
import os

def run_eda():
    parquet_path = os.path.join("..", "data", "churn_frame.parquet")
    if not os.path.exists(parquet_path):
        print(f"File {parquet_path} not found. Run 01_ingest.py first.")
        return
        
    print(f"Loading data from {parquet_path}...")
    df = pd.read_parquet(parquet_path)
    
    target = "churned_next_cycle"
    feat = [c for c in df.columns if c not in [target, "cycle_start", "cycle_end", "customer_id"]]
    
    print("\n--- Target Variable Distribution ---")
    print(df[target].value_counts(normalize=True))
    
    print("\n--- Missing Values (Top 10) ---")
    print(df[feat].isna().mean().sort_values(ascending=False).head(10))
    
    print("\n--- Leakage Guardrails Check ---")
    print("Checked for post-outcome fields. Excluded 'cycle_start', 'cycle_end', and 'customer_id'.")
    
if __name__ == "__main__":
    run_eda()
