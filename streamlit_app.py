
import streamlit as st
import pandas as pd
import numpy as np
import pickle

# -------------------------------
# Load the trained model
# -------------------------------
model_path = "Resume_builder.ipynb"
with open(model_path, "rb") as file:
    model = pickle.load(file)

# -------------------------------
# App title and description
# -------------------------------
st.title("🎯 Placement Predictor")
st.write("This web app predicts whether a student will get placed based on input features.")

# -------------------------------
# Input fields
# -------------------------------
st.header("Enter Student Details")

cgpa = st.number_input("CGPA", min_value=0.0, max_value=10.0, step=0.1)
iq = st.number_input("IQ Score", min_value=0, max_value=200, step=1)
profile_score = st.number_input("Profile Score (out of 100)", min_value=0, max_value=100, step=1)

# -------------------------------
# Predict button
# -------------------------------
if st.button("Predict Placement Result"):
    input_data = np.array([[cgpa, iq, profile_score]])
    prediction = model.predict(input_data)

    if prediction[0] == 1:
        st.success("✅ The student is likely to be placed!")
    else:
        st.error("❌ The student is not likely to be placed.")

# -------------------------------
# Footer
# -------------------------------
st.markdown("---")
st.caption("Developed by Satish Kumar | Powered by Streamlit")
