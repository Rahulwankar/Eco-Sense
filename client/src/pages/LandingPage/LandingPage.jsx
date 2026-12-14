
import React, { useState, useEffect } from "react";

import Navbar from "../../components/LandingPageComponent/Navbar";
import HeroSection from "./HeroSection";
import BenefitsSection from "./BenefitsSection";
import ImpactSection from "./ImpactSection";
import Footer from "../../components/LandingPageComponent/Footer";

const Landing = () => {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("eco-theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("eco-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen overflow-x-clip bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">

        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

        <main>
          <HeroSection />
          <BenefitsSection />
          <ImpactSection />
        </main>

        <Footer />

      </div>
    </div>
  );
};

export default Landing;
