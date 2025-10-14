# c:\ColabwithSatish\Resume Maker\Resume_Coverletter_Builder\Backend\api.py
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from resume_builder import build_resume, build_cover_letter
import os
import io

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "https://resume-maker-zeta-mauve.vercel.app"}})

# This helper function will transform the frontend data structure
# to what your build_resume and build_cover_letter functions expect.
def transform_data(frontend_data):
    profile = frontend_data.get('profile', {})
    experiences = frontend_data.get('experiences', [])
    education = frontend_data.get('education', [])

    # The python script expects a list of strings for skills, but gets a single string
    skills_list = profile.get('skills', '').split(',')

    # The python script expects details to be a list of strings
    for exp in experiences:
        if 'details' in exp and isinstance(exp['details'], str):
            # Split by newline if details are a single textarea string
            exp['details'] = [detail.strip() for detail in exp['details'].split('\n') if detail.strip()]

    backend_data = {
        "name": profile.get("fullName", ""),
        "email": profile.get("email", ""),
        "phone": profile.get("phoneNumber", ""),
        "location": profile.get("address", ""),
        "summary": profile.get("shortSummary", ""),
        "skills": skills_list,
        "target_role": profile.get("targetJob", ""),
        "experience": experiences,
        "education": education
    }
    return backend_data

@app.route('/api/build', methods=['POST'])
def build_documents():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400

        # Transform data to the format expected by your builder functions
        transformed_data = transform_data(data)

        # Generate documents in memory
        resume_doc = build_resume(transformed_data)
        # cover_letter_doc = build_cover_letter(transformed_data) # You can handle this in a similar way

        # Save resume to a memory buffer
        resume_buffer = io.BytesIO()
        resume_doc.save(resume_buffer)
        resume_buffer.seek(0)

        # Send the file for download
        return send_file(
            resume_buffer,
            as_attachment=True,
            download_name='Resume.docx',
            mimetype='application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        )

    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5001) # Running on a different port than the React dev server

