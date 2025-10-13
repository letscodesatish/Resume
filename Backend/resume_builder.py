from docx import Document

def build_resume(data):
    doc = Document()
    doc.add_heading(data.get("name", ""), 0)
    doc.add_paragraph(f"Email: {data.get('email', '')} | Phone: {data.get('phone', '')} | Location: {data.get('location', '')}")
    doc.add_heading("Summary", level=1)
    doc.add_paragraph(data.get("summary", ""))
    doc.add_heading("Experience", level=1)
    for exp in data.get("experience", []):
        doc.add_paragraph(f"{exp.get('title', '')} at {exp.get('company', '')} ({exp.get('start', '')}- {exp.get('end', '')})", style="List Bullet")
        for point in exp.get("details", []):
            doc.add_paragraph(point, style="List Bullet 2")
    doc.add_heading("Education", level=1)
    for edu in data.get("education", []):
        doc.add_paragraph(f"{edu.get('degree', '')}-{edu.get('institute', '')} ({edu.get('year', '')})")
    doc.add_heading("Skills", level=1)
    doc.add_paragraph(", ".join(data.get("skills", [])))
    return doc

def build_cover_letter(data):
    doc = Document()
    doc.add_paragraph(f"Dear Hiring Manager,\n")
    doc.add_paragraph(
        f"I am excited to apply for the position of {data['target_role']}. "
        f"with my experience in {', '.join(data['skills'])}, I am confident "
        f"that I can contribute effectively to your team."
    )
    doc.add_paragraph(
        "In my previous role, I gained valuable experience, including:"
    )
    for exp in data.get("experience", []):
        for point in exp.get("details", []):
            doc.add_paragraph(point, style="List Bullet")
    doc.add_paragraph("\nSincerely,\n" + data["name"])
    return doc

if __name__=="__main__":
    # Collect user information
    data={
        "name":input("Full Name: "),
        "email":input("Email: "),
        "phone":input("Phone: "),
        "location":input("Location: "),
        "summary":input("Short Professional Summary: "),
        "skills":input("Skills (comma separates): ").split(","),
        "target_role":input("Target Job Role: "),
        "experience":[
            {
                "title": input("Job Title: " ),
                "company": input("Company: " ),
                "start": input("Start Year: " ),
                "end": input("End Year/Present: " ),
                "details":[
                    input("Experience point 1: "),
                    input("Experience point 2: "),
                ]
            }
        ],
        "education":[
            {
                "degree": input("Degree: "),
                "institute": input("Institute: "),
                "year": input("Year of Graduation: "),
            }
        ]
    }
    resume_doc = build_resume(data)
    resume_doc.save("Resume.docx")
    cover_letter_doc = build_cover_letter(data)
    cover_letter_doc.save("CoverLetter.docx")