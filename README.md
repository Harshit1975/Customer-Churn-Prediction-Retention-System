# Customer Churn Prediction & Retention System

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=for-the-badge&logo=fastapi)
![XGBoost](https://img.shields.io/badge/XGBoost-2.0-blue?style=for-the-badge&logo=xgboost)
![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-1.4-F7931E?style=for-the-badge&logo=scikit-learn)

A complete, end-to-end Machine Learning system that predicts which customers are likely to churn in the next billing cycle, explains key drivers, and triggers retention actions via a FastAPI scoring service and a Next.js success-ops dashboard.

---

## 1️⃣ What is Customer Churn?

**Simple Explanation:**  
Customer churn is when people stop using your product or service. Imagine you have a subscription to Netflix, and you cancel it. That means you "churned". For a business, losing customers means losing money.

**Technical Explanation:**  
Churn is a binary classification problem where the objective is to predict if a user $i$ will remain active or become inactive in period $T+1$ based on their behavior, billing, and demographic data in periods $T, T-1, ... T-N$.

**Why is it important?**
* **Reduce customer loss:** It costs 5-25x more to acquire a new customer than to retain an existing one.
* **Targeted marketing:** Knowing *who* is likely to churn allows you to offer selective discounts (saving money compared to blanketing everyone).
* **Workflow:** Customer Data → Preprocessing → XGBoost Model → Churn Probability → Business Rules Engine → Next.js Dashboard → Retention Intervention.

## 2️⃣ Tech Stack 

**Option A (Easy):** Scikit-Learn (Logistic Regression) + Streamlit
**Option B (Intermediate):** Random Forest + Flask + Basic React
**Option C (Advanced - SELECTED):** XGBoost + Optuna + FastAPI + Next.js (TailwindCSS) + Docker

*Why Option C?* This stack mirrors modern enterprise MLOps. XGBoost provides state-of-the-art tabular performance, Optuna tunes it automatically, FastAPI is the industry standard for ML model serving, and Next.js is the premier React framework for building professional interfaces.

## 3️⃣ Project Architecture

1. **Input:** Synthetic Data Simulator mimicking a real data pipeline (billing, usage, SLAs).
2. **Processing:** Scikit-Learn `ColumnTransformer` handling imputations and encoding. Feature engineering adding ratios (e.g., `price_to_tenure`).
3. **Model:** Calibrated `XGBClassifier` tuned with Optuna.
4. **API:** FastAPI serving `predict_proba` via a REST endpoint.
5. **Output:** Next.js Operations Dashboard mapping probabilities to business actions (e.g., "Priority Support Callback").

## 4️⃣ Folder Structure

```text
Customer-Churn-Prediction/
│
├── data/                  # Raw CSV and Parquet files
├── notebooks/             # Data generation, ingestion, and EDA
│   ├── 00_generate_data.py
│   ├── 01_ingest.py
│   └── 02_eda.py
├── src/                   # Core ML pipeline
│   ├── features.py
│   ├── pipeline.py
│   ├── train_baselines.py
│   └── tune_optuna.py
├── models/                # Saved Joblib models
├── frontend/              # Next.js Application
├── main.py                # FastAPI Application
└── requirements.txt       # Python dependencies
```

## 5️⃣ Installation Guide

### Prerequisites
* Python 3.10+
* Node.js 18+

<img width="1144" height="869" alt="Screenshot 2026-04-29 192924" src="https://github.com/user-attachments/assets/243dbc82-cdae-4907-aa81-f920e5140ef6" />

### Step-by-Step Setup

1. **Clone the repo & Setup Python Environment**
   ```bash
   git clone https://github.com/yourusername/Customer-Churn-Prediction.git
   cd Customer-Churn-Prediction
   python -m venv venv
   # Windows: venv\Scripts\activate
   # Mac/Linux: source venv/bin/activate
   pip install -r requirements.txt
   ```

2. **Generate Data & Train Model**
   ```bash
   cd notebooks
   python 00_generate_data.py
   python 01_ingest.py
   cd ../src
   python train_baselines.py
   python tune_optuna.py
   cd ..
   ```

3. **Start the FastAPI Server**
   ```bash
   uvicorn main:app --reload
   ```

4. **Start the Next.js Dashboard** (Open a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

Navigate to `http://localhost:3000` to view the dashboard!

## 6️⃣ Virtual Simulation

Since we don't have real company data, this project uses `notebooks/00_generate_data.py` to create a virtual simulation. 
* **Customer Behavior:** The simulation links behaviors together. For example, if a customer has high `support_tickets` and low `active_days`, their hidden base churn probability increases.
* **Leakage Guardrails:** We explicitly exclude features that happen *after* the churn event to ensure our model doesn't "cheat".
* **Prediction:** The model learns these simulated patterns just like it would on real Snowflake/Redshift data.

## 7️⃣ Proof Strategy (For Resumes/Interviews)

If you are using this for placements:
* **Day 1:** Review code architecture. Understand the difference between Logistic Regression and XGBoost.
* **Day 2:** Learn how `ColumnTransformer` prevents data leakage during cross-validation.
* **Day 3:** Run the app. Take screenshots. Push to your GitHub.
* **Day 4:** Add to resume: *"Developed end-to-end Customer Churn prediction pipeline using XGBoost and Optuna, deployed via FastAPI to a Next.js operations dashboard, enabling simulated retention workflows."*

## 8️⃣ GitHub Commands

To push this to your own GitHub:
```bash
git init
git add .
git commit -m "Initial commit: Complete Churn Prediction System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Customer-Churn-Prediction.git
git push -u origin main
```

<img width="858" height="360" alt="Screenshot 2026-04-29 192931" src="https://github.com/user-attachments/assets/b54316cb-b2b1-4ff2-ae6b-95ef3504766f" />


<img width="859" height="583" alt="Screenshot 2026-04-29 192949" src="https://github.com/user-attachments/assets/1d2d9fd6-0b04-4f60-95e9-2c22179f780a" />


<img width="1448" height="748" alt="Screenshot 2026-04-29 193652" src="https://github.com/user-attachments/assets/fa79e14d-8f4d-4365-9d15-664306311e0a" />



