export function Experiences({ experiences, setExperience }) {
  function addExperience() {
    setExperience([
      ...experiences,
      {
        id: crypto.randomUUID(), // Add a unique ID for each experience
        jobTitle: "",
        company: "",
        startYear: "",
        endYear: "",
        details: "",
      },
    ]);
  }

  function removeExperience(indexToRemove) {
    const updatedExperiences = experiences.filter(
      (_, index) => index !== indexToRemove
    );
    setExperience(updatedExperiences);
  }

  function handleChangeExperience(event, index) {
    // 1. Create a new array from the current state
    const updatedExperiences = experiences.map((exp, i) => {
      // 2. If it's the item we want to update, create a new object
      if (index === i) {
        return {
          ...exp, // 3. Copy the existing properties
          [event.target.name]: event.target.value, // 4. Update the specific field
        };
      }
      // 5. Otherwise, return the original item
      return exp;
    });
    // 6. Set the new array as the state
    setExperience(updatedExperiences);
  }

  return (
    <>
      <div>
        <h2>Experiences</h2>
        {experiences.map((experience, index) => (
          // Use the unique ID as the key
          <div key={experience.id}>
            <h3>Experience {index + 1}</h3>
            {/* Bind the input's value to the state to make it a "controlled component" */}
            <input
              type="text"
              name="jobTitle"
              placeholder="Job Title"
              value={experience.jobTitle}
              onChange={(e) => handleChangeExperience(e, index)}
            />
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={experience.company}
              onChange={(e) => handleChangeExperience(e, index)}
            />
            <input
              type="text"
              name="startYear"
              placeholder="Start Year"
              value={experience.startYear}
              onChange={(e) => handleChangeExperience(e, index)}
            />
            <input
              type="text"
              name="endYear"
              placeholder="End Year"
              value={experience.endYear}
              onChange={(e) => handleChangeExperience(e, index)}
            />
            <button type="button" onClick={() => removeExperience(index)}>
              Remove Experience
            </button>
            <textarea
              name="details"
              placeholder="Details of work (one point per line)"
              value={experience.details}
              onChange={(e) => handleChangeExperience(e, index)}
              rows="4"
            />
            <hr />
          </div>
        ))}
      </div>
      <div>
        <button type="button" onClick={addExperience}>
          Add Experience
        </button>
      </div>
    </>
  );
}
