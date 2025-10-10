import streamlit as st
import resume  # your main code file (resume.py)

st.set_page_config(page_title="Resume Builder", page_icon="📄")

st.title("📄 AI Resume Builder")
st.write("Generate your professional resume using Streamlit!")

# You can now call functions from resume.py
resume.main()  # if your resume.py has a function named main()
