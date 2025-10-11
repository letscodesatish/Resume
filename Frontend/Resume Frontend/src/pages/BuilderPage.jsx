

export function BuilderPage() {

    return(
        <>
            <div>
                <h1>Resume Builder</h1>
            </div>
            <form action="submit">
                <input type="text" placeholder="Name"/>
                <input type="email" placeholder="Email"/>
                <input type="phone" placeholder="Phone Number"/>
                <input type="text" placeholder="Adress" />
                <input type="text" placeholder="Short Summary" />
                <input type="text" placeholder="Skills" />
                <input type="text" placeholder="Target Job" />
                <input type="text" placeholder="Number of Experience" />
                <input type="text" placeholder="No. of Educational Qualifications"/>
            </form>
        </>
    );
}