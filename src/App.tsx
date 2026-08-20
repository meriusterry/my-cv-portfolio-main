import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Skills from "./components/Skills";
import Projects from "./components/Projects";

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'dark';
  });

  useEffect(() => {
    const htmlElement = document.documentElement;
    htmlElement.classList.remove('dark', 'light');
    htmlElement.classList.add(theme);
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Force body background
    document.body.style.backgroundColor = theme === 'dark' ? '#0f172a' : '#f1f5f9';
    document.body.style.color = theme === 'dark' ? '#f1f5f9' : '#0f172a';
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    
    // Force root background
    const root = document.getElementById('root');
    if (root) {
      root.style.backgroundColor = theme === 'dark' ? '#0f172a' : '#f1f5f9';
      root.style.transition = 'background-color 0.3s ease';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="app-container min-h-screen w-full transition-colors duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Home />
      <About />
      <Services />
      <Skills />
      <Projects/>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;