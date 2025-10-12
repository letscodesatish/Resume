import { useState } from "react";

export function EducationalQualifications() {
    const [eduDetails, setEduDetails] = useState([]);
    

    function addEduDetails(){
        setEduDetails([
            ...eduDetails,
            {
                id: crypto.randomUUID(),
                degree: "",
                institute: "",
                passYear: "",
            }
        ])
    }

    function handleChangeDetails(e, indexToChange) {
        const updatedDetails = eduDetails.map((eduDetail, index)=>{
            if (indexToChange === index) {
                return {
                    ...eduDetail,
                    [e.target.name] : e.target.value
                };
            }

            return eduDetail
        })

        setEduDetails(updatedDetails)
    }

    function removeEduDetail(indexToRemove) {
        const updatedDetails = eduDetails.filter((_, index)=> index !== indexToRemove );
        setEduDetails(updatedDetails)
    }

    return(
        <>
        <div>
            <h2>Educational Details</h2>
            {
                eduDetails.map((eduDetail, index)=>(
                    <div key={eduDetail.id}>
                        <h3>Education Detail {index+1}</h3>
                        <input type="text" name="degree" value={eduDetail.degree} onChange={(e)=>handleChangeDetails(e, index)} placeholder="Degree"/>
                        <input type="text" name="institute" value={eduDetail.institute} onChange={(e)=>handleChangeDetails(e, index)} placeholder="Institutes Name"/>
                        <input type="text" name="passYear" value={eduDetail.passYear} onChange={(e)=>handleChangeDetails(e, index)} placeholder="Pass Year"/>
                        <button type="button" onClick={()=>removeEduDetail(index)}>Remove Education</button>
                    </div>
                ))
            }
            <button type="button" onClick={addEduDetails}>Add Education</button>
        </div>
        </>
    );
}