import { useNavigate } from "react-router";
import AnimatedPage from "../Components/AnimatedPage";
import "./DisplayInfoPage.css";

export function DisplayInfo({ resumeDets, experiences, eduDetails }) {
  const navigate = useNavigate();

  function handleNavigate() {
    navigate("/");
  }

  async function handleSubmit() {
    const payload = {
      profile: resumeDets,
      experiences: experiences,
      education: eduDetails,
    };

    try {
      // IMPORTANT: Replace this with the URL of your deployed backend
      const response = await fetch("https://resume-maker-backend-tr7b.onrender.com/api/build", {        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // The backend sends a file, so we handle it as a blob
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Resume.docx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("There was an error building the resume:", error);
      // You could show an error message to the user here
    }
  }

  return (
    <AnimatedPage>
      <div className="display-info-container resume-preview">
                <h1>Preview</h1>
                {/* Profile Section */}
                <div className="section profile-section">
                    <h2>{resumeDets.fullName}</h2>
                    <p>{resumeDets.email} | {resumeDets.phoneNumber} | {resumeDets.address}</p>
                    <h3>Summary</h3>
                    <p>{resumeDets.shortSummary}</p>
                    <h3>Skills</h3>
                    <p>{resumeDets.skills}</p>
                </div>

                {/* Experiences Section */}
                {experiences && experiences.length > 0 && (
                    <div className="section experience-section">
                        <h2>Experience</h2>
                        {experiences.map((exp) => (
                            <div key={exp.id} className="item">
                                <h4>{exp.jobTitle} at {exp.company}</h4>
                                <p>{exp.startYear} - {exp.endYear}</p>
                                <ul>
                                    {exp.details.split('\n').map((detail, i) => (
                                        <li key={i}>{detail}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}

                {/* Education Section */}
                {eduDetails && eduDetails.length > 0 && (
                    <div className="section education-section">
                        <h2>Education</h2>
                        {eduDetails.map((edu) => (
                            <div key={edu.id} className="item">
                                <h4>{edu.degree}</h4>
                                <p>{edu.institute}</p>
                                <p>Graduated: {edu.passYear}</p>
                            </div>
                        ))}
                    </div>
                )}
      </div>
      <div>
        <button type="button" onClick={handleNavigate}>
          Edit
        </button>
      </div>
      <div>
        <button type="button" onClick={handleSubmit}>
          Download
        </button>
      </div>
    </AnimatedPage>
  );
}
