import { Route, Routes } from "react-router-dom";
import Navbar from "../component/Navbar";
import Home from "../pages/Home";
import About from "../pages/About";     
import Education from "../pages/Education";   
import Contact from "../pages/Contact";     
import Footer from "../component/Footer";

const MainRoute = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
};

export default MainRoute;