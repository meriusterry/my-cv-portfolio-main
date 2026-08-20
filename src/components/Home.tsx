import React, { useState, useEffect } from "react";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import profilePic from '../assets/images/pic11.jpeg';

export default function Home() {
  const fullText = "Hi, I'm Merius Terry Ntuli";
  const subTexts = ["Full-Stack Developer", "Software Engineer", "Problem Solver"];
  const [displayedText, setDisplayedText] = useState("");
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const speed = isDeleting ? 40 : 100;
    const timeout = setTimeout(() => {
      setDisplayedText(fullText.substring(0, index));
      
      if (!isDeleting && index < fullText.length) {
        setIndex(index + 1);
      } else if (isDeleting && index > 0) {
        setIndex(index - 1);
      } else if (index === fullText.length) {
        setTimeout(() => setIsDeleting(true), 4000);
      } else if (index === 0 && isDeleting) {
        setIsDeleting(false);
        setSubIndex((prev) => (prev + 1) % subTexts.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [index, isDeleting, fullText]);

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center px-6 relative overflow-hidden transition-colors duration-300 pt-20"
      style={{ 
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)'
      }}
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-br from-purple-200/30 to-indigo-200/30 dark:from-purple-500/10 dark:to-indigo-500/10 rounded-full blur-3xl transition-opacity duration-300"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-pink-200/30 to-purple-200/30 dark:from-pink-500/10 dark:to-purple-500/10 rounded-full blur-3xl transition-opacity duration-300"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-purple-100/20 dark:border-purple-500/5 rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 relative z-10">
        {/* Left Side - Text */}
        <div className="md:w-1/2 text-center md:text-left">
          {/* Status Badge */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.2)'
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span 
              className="text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              Open to opportunities
            </span>
          </div>
          
          {/* Main Heading - FIXED for dark mode */}
          <h1 
            className="text-4xl md:text-6xl font-extrabold mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {displayedText}
            <span className="inline-block w-[3px] h-10 ml-1 bg-purple-500 animate-pulse"></span>
          </h1>

          {/* Subtitle */}
          <div className="mb-6">
            <span className="text-2xl md:text-3xl font-medium bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              {subTexts[subIndex]}
            </span>
          </div>

          {/* Description - FIXED for dark mode */}
          <p 
            className="max-w-2xl text-lg mb-10 leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            I'm a passionate Software Development graduate from Tshwane University of Technology with hands-on experience building web 
            and mobile applications using Laravel, React, TypeScript, and Kotlin. 
            I specialize in creating robust, scalable solutions that solve real-world problems and deliver exceptional user experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#projects" 
              className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 overflow-hidden shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)'
              }}
            >
              <span className="relative z-10">View Projects</span>
              <FiArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            <a 
              href="#contact" 
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105 border-2 border-purple-500 text-purple-600 dark:text-purple-400 hover:bg-purple-500 hover:text-white dark:hover:text-white"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-8 justify-center md:justify-start">
            <a 
              href="https://github.com/meriusterry" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group p-3 rounded-full shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-110 border"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)'
              }}
            >
              <FiGithub className="w-5 h-5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300" />
            </a>
            <a 
              href="https://www.linkedin.com/in/merius-ntuli-a605a3166/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-3 rounded-full shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-110 border"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)'
              }}
            >
              <FiLinkedin className="w-5 h-5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300" />
            </a>
            <a 
              href="mailto:meriusterry@gmail.com"
              className="group p-3 rounded-full shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-110 border"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)'
              }}
            >
              <FiMail className="w-5 h-5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300" />
            </a>
          </div>
        </div>

        {/* Right Side - Profile Picture */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div className="relative group">
            <div 
              className="absolute inset-0 rounded-full blur-2xl opacity-20 dark:opacity-30 group-hover:opacity-40 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #ec4899)'
              }}
            />
            <div 
              className="absolute -inset-8 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
              }}
            />
            
            <div 
              className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 shadow-2xl transition-all duration-500 group-hover:scale-105"
              style={{
                borderColor: 'var(--bg-card)',
                boxShadow: '0 25px 50px -12px rgba(139, 92, 246, 0.25)'
              }}
            >
              <img 
                src={profilePic} 
                alt="Merius Terry Ntuli" 
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.className = 'relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-dark-800 shadow-2xl shadow-purple-500/20 dark:shadow-purple-500/10 group-hover:shadow-purple-500/40 dark:group-hover:shadow-purple-500/30 transition-all duration-500 group-hover:scale-105 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 flex items-center justify-center';
                    parent.innerHTML = `
                      <div class="text-center transform group-hover:scale-110 transition-transform duration-500">
                        <span class="text-7xl font-bold text-purple-600 dark:text-purple-400">TN</span>
                        <p class="text-sm text-slate-500 dark:text-gray-400 mt-2">Terry Ntuli</p>
                      </div>
                    `;
                  }
                }}
              />
            </div>
            
            <div 
              className="absolute -inset-4 rounded-full transition-all duration-500 group-hover:scale-110"
              style={{
                border: '1px solid rgba(139, 92, 246, 0.2)'
              }}
            />
            <div 
              className="absolute -inset-8 rounded-full animate-spin-slow transition-all duration-500"
              style={{
                border: '1px solid rgba(139, 92, 246, 0.1)'
              }}
            />
            <div 
              className="absolute -inset-12 rounded-full animate-spin-slow transition-all duration-500"
              style={{
                border: '1px solid rgba(139, 92, 246, 0.05)',
                animationDirection: 'reverse'
              }}
            />
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes spin-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 20s linear infinite;
          }
        `}
      </style>
    </section>
  );
}