import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Experiences } from "./Experiences";
import { EducationalQualifications } from "./EducationalQualifications";
import { ResumeDets } from "./ResumeDets";
import AnimatedPage from "../Components/AnimatedPage";
import "../App.css";

export function BuilderPage({
  allInfo,
  setAllInfo,
  resumeDets,
  setResumeDets,
  experiences,
  setExperience,
  eduDetails,
  setEduDetails,
}) {
  // State is now a single object, not an array

  const navigate = useNavigate();
  useEffect(() => {
    setAllInfo([resumeDets, ...experiences, ...eduDetails]);

    console.log(allInfo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumeDets, experiences, eduDetails]);

  // This handler is now simpler since we're updating a single object

  function handleClear() {
    localStorage.removeItem("edu");
    localStorage.removeItem("exp");
    localStorage.removeItem("profile");
    localStorage.removeItem("info");

    setAllInfo([]);
    setEduDetails([]);
    setExperience([]);
    setResumeDets({
      fullName: "",
      email: "",
      phoneNumber: "",
      address: "",
      shortSummary: "",
      skills: "",
      targetJob: "",
    });
  }

  async function handlePreview() {
    navigate("/displayInfo");
  }

  return (
    <AnimatedPage>
      <div>
        <h1>Resume Builder</h1>
      </div>
      {/* We no longer need to map over an array */}
      <form>
        <ResumeDets
          resumeDets={resumeDets}
          setResumeDets={setResumeDets}
        ></ResumeDets>
        <Experiences
          experiences={experiences}
          setExperience={setExperience}
        ></Experiences>
        <EducationalQualifications
          eduDetails={eduDetails}
          setEduDetails={setEduDetails}
        ></EducationalQualifications>
        <div className="preview-clear-flex">
          <button type="button" onClick={handlePreview}>
            Preview
          </button>
          <button type="button" onClick={handleClear}>
            Clear
          </button>
        </div>
      </form>
    </AnimatedPage>
  );
}
