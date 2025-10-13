import { useNavigate } from "react-router";

export function DisplayInfo({allInfo, resumeDets, experiences, eduDetails}) {

        const navigate = useNavigate()

        function handleNavigate() {
            navigate('/')
        }

     async function handleSubmit() {
        const payload = {
              profile: resumeDets,
              experiences: experiences,
              education: eduDetails,
            };
        
            try {
              const response = await fetch('http://127.0.0.1:5001/api/build', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
              });
        
              if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
              }
        
              // The backend sends a file, so we handle it as a blob
              const blob = await response.blob();
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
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


    
    return(
        <>

          {allInfo.map((elem, index)=>(
              <div key = { index }>
                { Object.entries(elem).map(([key, value])=>{
                    if (key !== "id") {
                        return (
                            <p key={key}>
                                {key}: {value}
                            </p>
                        );
                    }
                })  
            }
            </div>

          ))} 
          <div>
            <button type="button" onClick = { handleNavigate } >Edit</button>
            </div> 
            <div>
            <button type="submit" onClick={handleSubmit}>Download</button>
            </div>
        </>
    );
}