import React, { useState, useEffect } from "react";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Features from "./Features";
import Projects from "./Projects";
import Team from "./Team";
import Events from "./Events";
import Achievements from "./Achievements";
import JoinUs from "./JoinUs";
import Footer from "./Footer";

const HomePage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen bg-black text-white transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Header />
      <Hero />
      <About />
      <Features />
      <Projects />
      <Team />
      <Events />
      <Achievements />
      <JoinUs />
      <Footer />
    </div>
  );
};

export default HomePage;