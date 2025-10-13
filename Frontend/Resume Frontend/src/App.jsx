import { Routes, Route } from 'react-router';
import './App.css';
import { BuilderPage } from './pages/BuilderPage';
import { useState } from 'react';
import { DisplayInfo } from './pages/DisplayInfoPage';

function App() {
  const [allInfo, setAllInfo] = useState([])

  return(  
  <Routes>
    <Route path='/' element={<BuilderPage allInfo = {allInfo} setAllInfo = {setAllInfo}/>} />
    <Route path='/displayInfo' element={<DisplayInfo allInfo = {allInfo} setAllInfo = {setAllInfo} />} />
  </Routes>
  );

}

export default App;
