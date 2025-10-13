export function ResumeDets({ resumeDets, setResumeDets }) {
  function handleChangeResumeDets(e) {
    setResumeDets({
      ...resumeDets,
      [e.target.name]: e.target.value,
    });
  }
  
  return (
    <div>
      <input
        type="text"
        placeholder="Name"
        name="fullName"
        value={resumeDets.fullName}
        onChange={handleChangeResumeDets}
      />
      <input
        type="email"
        placeholder="Email"
        name="email"
        value={resumeDets.email}
        onChange={handleChangeResumeDets}
      />
      <input
        type="phone"
        placeholder="Phone Number"
        name="phoneNumber"
        value={resumeDets.phoneNumber}
        onChange={handleChangeResumeDets}
      />
      <input
        type="text"
        placeholder="Address"
        name="address"
        value={resumeDets.address}
        onChange={handleChangeResumeDets}
      />
      <textarea
        type="text"
        placeholder="Short Summary"
        name="shortSummary"
        value={resumeDets.shortSummary}
        onChange={handleChangeResumeDets}
      />
      <input
        type="text"
        placeholder="Skills"
        name="skills"
        value={resumeDets.skills}
        onChange={handleChangeResumeDets}
      />
      <input
        type="text"
        placeholder="Target Job"
        name="targetJob"
        value={resumeDets.targetJob}
        onChange={handleChangeResumeDets}
      />
    </div>
  );
}
