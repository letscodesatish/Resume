import { Routes, Route } from 'react-router';
import './App.css';
import { Experiences } from './pages/Experiences';
import { BuilderPage } from './pages/BuilderPage';

function App() {
  return(  
  <Routes>
    <Route path='/' element={<Experiences />} />
  </Routes>
  );

}

export default App;
