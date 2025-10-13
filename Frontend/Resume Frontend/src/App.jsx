import { Routes, Route } from 'react-router';
import './App.css';
import { BuilderPage } from './pages/BuilderPage';
import { useEffect, useState } from 'react';
import { DisplayInfo } from './pages/DisplayInfoPage';

function App() {


      const exp = JSON.parse(localStorage.getItem('exp'))
    const edu  = JSON.parse(localStorage.getItem('edu'))
    const profile = JSON.parse(localStorage.getItem('profile'))

    const [resumeDets, setResumeDets] = useState(profile || {
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    shortSummary: "",
    skills: "",
    targetJob: "",
  });

  
  const [experiences, setExperience] = useState(exp || []);
  const [eduDetails, setEduDetails] = useState(edu || []);
  const info = JSON.parse(localStorage.getItem('info'))
  const [allInfo, setAllInfo] = useState(info || [])

  useEffect(()=>{
    localStorage.setItem('info', JSON.stringify(allInfo))
    localStorage.setItem('exp', JSON.stringify(experiences))
    localStorage.setItem('edu', JSON.stringify(eduDetails))
    localStorage.setItem('profile', JSON.stringify(resumeDets))
  }, [allInfo, experiences, eduDetails, resumeDets])

  return(  
  <Routes>
    <Route path='/' element={<BuilderPage allInfo = {allInfo} setAllInfo = {setAllInfo} resumeDets = {resumeDets} setResumeDets = {setResumeDets} experiences = {experiences} setExperience = {setExperience} eduDetails = {eduDetails} setEduDetails = {setEduDetails}/>} />
    <Route path='/displayInfo' element={<DisplayInfo allInfo = {allInfo} resumeDets = {resumeDets} experiences = {experiences} eduDetails = {eduDetails}  />} />
  </Routes>
  );

}

export default App;
