
export function DisplayInfo({allInfo}) {
    function handleClick() {
        console.log(allInfo)
    }


    
    return(
        <>
          <button type="button" onClick={handleClick}>Display Info</button>

          {allInfo.map((elem, index)=>(
            <div key = { index }>
                { Object.entries(elem).map(([key, value])=>(
                    <p key={key}>
                        {key}: {value}
                    </p>
                ))  }
            </div>
          ))}  
        </>
    );
}