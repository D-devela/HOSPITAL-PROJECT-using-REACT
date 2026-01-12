import { Routes, Route } from "react-router-dom";
import Navbar from "./COMPONENT/Navbar";

import Home from "./PAGES/Home";
import About from "./PAGES/About";
import Services from "./PAGES/Services";
import Doctors from "./PAGES/Doctors";
import Appointment from "./PAGES/Appointment";
import Contact from "./PAGES/Contact";
import Footer from "./PAGES//Footer";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
