import React from "react";
import { Routes, Route } from "react-router-dom";
import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import MyWork from "./Components/My Work/MyWork";
import Services from "./Components/Servicess/Services";
// import Services from "./Components/Services/Services";
// import Portfolio from "./Components/Portfolio/Portfolio";
// import Contact from "./Components/Contact/Contact";
// import MyWork from "./Components/My Work/MyWork";

const MyRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      {/* <Route path="/portfolio" element={<Portfolio />} /> */}
      <Route path="/contact" element={<Contact />} />
      <Route path="/mywork" element={<MyWork />} />
    </Routes>
  );
};

export default MyRoutes;
