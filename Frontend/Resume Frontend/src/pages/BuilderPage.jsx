import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Experiences } from "./Experiences";
import { EducationalQualifications } from "./EducationalQualifications";


export function BuilderPage({allInfo, setAllInfo, resumeDets, setResumeDets, experiences, setExperience, eduDetails, setEduDetails}) {
  // State is now a single object, not an array
  
  const navigate = useNavigate();
  useEffect(()=>{
    setAllInfo([
        resumeDets,
        ...experiences,
        ...eduDetails,
    ])
    
    console.log(allInfo)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumeDets, experiences, eduDetails]);


  // This handler is now simpler since we're updating a single object
  function handleChangeResumeDets(e) {
    setResumeDets({
      ...resumeDets,
      [e.target.name]: e.target.value,
    });
  }

  function handleClear() {
    localStorage.removeItem('edu')
    localStorage.removeItem('exp')
    localStorage.removeItem('profile')
    localStorage.removeItem('info')
    
    setAllInfo([])
    setEduDetails([])
    setExperience([])
    setResumeDets({
      fullName: "",
      email: "",
      phoneNumber: "",
      address: "",
      shortSummary: "",
      skills: "",
      targetJob: "",
    })
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Instead of navigating, we will send data to the backend
    navigate('/displayInfo')

    
  }


  return (
    <>
      <div>
        <h1>Resume Builder</h1>
      </div>
      {/* We no longer need to map over an array */}
      <form onSubmit={handleSubmit}>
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
        <button type="submit">
            Submit
        </button>
        <div>
          <button type="button" onClick = { handleClear }>Clear</button>
        </div>
      </form>
    </>
  );
}
