import { useEffect, useState } from "react";
import { Experiences } from "./Experiences";
import { EducationalQualifications } from "./EducationalQualifications";

export function BuilderPage() {
  // State is now a single object, not an array
  const [resumeDets, setResumeDets] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    shortSummary: "",
    skills: "",
    targetJob: "",
  });

  const [allInfo, setAllInfo] = useState([])
  const [experiences, setExperience] = useState([]);
  const [eduDetails, setEduDetails] = useState([]);

  useEffect(()=>{
    setAllInfo([
        resumeDets,
        ...experiences,
        ...eduDetails,
    ])
  }, [resumeDets, experiences, eduDetails]);


  // This handler is now simpler since we're updating a single object
  function handleChangeResumeDets(e) {
    setResumeDets({
      ...resumeDets,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit() {
    console.log(allInfo)
  }

  return (
    <>
      <div>
        <h1>Resume Builder</h1>
      </div>
      {/* We no longer need to map over an array */}
      <form action="displayinfo">
        <div>
          <input type="text" placeholder="Name" name="fullName" value={resumeDets.fullName} onChange={handleChangeResumeDets} />
          <input type="email" placeholder="Email" name="email" value={resumeDets.email} onChange={handleChangeResumeDets} />
          <input type="phone" placeholder="Phone Number" name="phoneNumber" value={resumeDets.phoneNumber} onChange={handleChangeResumeDets} />
          <input type="text" placeholder="Address" name="address" value={resumeDets.address} onChange={handleChangeResumeDets} />
          <input type="text" placeholder="Short Summary" name="shortSummary" value={resumeDets.shortSummary} onChange={handleChangeResumeDets} />
          <input type="text" placeholder="Skills" name="skills" value={resumeDets.skills} onChange={handleChangeResumeDets} />
          <input type="text" placeholder="Target Job" name="targetJob" value={resumeDets.targetJob} onChange={handleChangeResumeDets} />
        </div>
        <Experiences
          experiences={experiences}
          setExperience={setExperience}
        ></Experiences>
        <EducationalQualifications
          eduDetails={eduDetails}
          setEduDetails={setEduDetails}
        ></EducationalQualifications>
        <button type="submit" onClick={handleSubmit}>
            Submit
        </button>
      </form>
    </>
  );
}
