import { useState } from 'react'
import kk from "./kk.jpg";
import mahesh from "./mahesh.jpg";
import ok from "./ok.jpg";
import ok1 from "./ok1.webp";
import ok2 from "./ok2.jpg";
import ok3 from "./ok3.webp";
import ok4 from "./ok4.webp";
import ok5 from "./ok5.webp";
import ok6 from "./ok6.jpg";
import ok7 from "./ok7.jpg";
import ok8 from "./ok8.jpg";
import ok9 from "./ok9.webp";
import ok10 from "./ok10.webp";
import ok11 from "./ok11.webp";
import ok12 from "./ok12.webp";
import ok22 from "./ok22.jpg";
import ok23 from "./ok23.jpg";
import ok24 from "./ok24.jpg";
import './Home.css'
import './App.css'

import{ BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Navbar from "../Navbar.jsx";
import Home from "../Home.jsx";
import About from "../About.jsx";
import Contact from"../Contact.jsx";

function App() { 
 
  return (
 <Router>
  <Navbar/>
<Routes>
  <Route path='/' element={<Home />}/>
      <Route path='/about' element={<About />}/>
  <Route path='/contact' element={<Contact />}/>  



</Routes>
</Router> 
  );
}

export default App;
