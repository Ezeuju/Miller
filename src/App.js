import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from "./screens/Home"
import Projects from "./components/Project";
import ServicesPage from './components/ServicesPage';
import About from './components/About';
import Contact from './components/Contact';


function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/projects" element={<Projects />} />
        <Route path="/ServicesPage" element={<ServicesPage />} />
        <Route path="/About"  element={<About />} />
        <Route path="/Contact"  element={<Contact />} />
     

      </Routes>
    </div>
  );
}

export default App;
