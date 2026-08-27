import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import HomePage from "../pages/HomePage";
import Menu from "../pages/Menu";
import Footer from "../components/Footer";
import Story from "../pages/Story";
import Experience from "../pages/Experiance";
import Visit from "../pages/Visit";
import Contact from "../pages/Contact";
import ScrollToTop from "../components/ScrollToTop";
const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<Menu/>} />
        <Route path="/story" element={<Story/>}/>
        <Route path="/experience" element={<Experience/>}/>
        <Route path="/visit" element={<Visit/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <Footer/>
    </>
  );
};

export default AppRoutes;