import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contact from "./pages/Contact";

import useScrollAnimation from "./utils/useScrollAnimation";

export default function App() {
  const [dark, setDark] = useState(false);

  useScrollAnimation();

  return (
    <div className={dark ? "dark" : ""}>
      <Navbar dark={dark} setDark={setDark} />

      {/* 🔥 prevents white flash */}
      <main className="page-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
