import { useState } from "react";

export function Experiences() {
  const [expCount, setExpCount] = useState(0);

  function experienceBlockFields(key) {
    return (
      <div>
        <h3>Experience {key + 1}</h3>
        <input type="text" placeholder="Job Title" />
        <input type="text" placeholder="Company Name" />
        <input type="text" placeholder="Start Year" />
        <input type="text" placeholder="End Year/Present" />
        <input type="text" placeholder="Skills" />
        <hr />
      </div>
    );
  }

  function addExperienceEntry(e) {
    const newCount = parseInt(e.target.value, 10);

    if (!isNaN(newCount) && newCount >= 0) {
      setExpCount(newCount);
    }
  }

  const experienceBlocks = Array.from({ length: expCount }, (_, index) => (
    <div key={index}>{experienceBlockFields(index)}</div>
  ));

  return (
    <>
      <input
        type="number"
        min="0"
        max="10"
        step="1"
        value={expCount}
        onChange={addExperienceEntry}
      />
      <div>
        <h1>Experience{expCount}</h1>
        {experienceBlocks}
      </div>
    </>
  );
}
