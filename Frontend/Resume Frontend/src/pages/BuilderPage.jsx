import { useState } from "react-router";
import { Experiences } from "./Experiences";
import { EducationalQualifications } from "./EducationalQualifications";

export function BuilderPage() {
  const [experiences, setExperience] = useState([]);
  const [eduDetails, setEduDetails] = useState([]);

  return (
    <>
      <div>
        <h1>Resume Builder</h1>
      </div>
      <form action="submit">
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="phone" placeholder="Phone Number" />
        <input type="text" placeholder="Adress" />
        <input type="text" placeholder="Short Summary" />
        <input type="text" placeholder="Skills" />
        <input type="text" placeholder="Target Job" />
        <Experiences
          experiences={experiences}
          setExperience={setExperience}
        ></Experiences>
        <EducationalQualifications
          eduDetails={eduDetails}
          setEduDetails={setEduDetails}
        ></EducationalQualifications>
      </form>
    </>
  );
}
