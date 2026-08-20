import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary/30 dark:bg-dark-800/50 border-t border-border text-text-secondary py-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm">
              © {new Date().getFullYear()} Merius Terry Ntuli
            </p>
          </div>

          <div className="flex gap-3">
            <a 
              href="https://github.com/meriusterry" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-card hover:bg-card-hover text-text-secondary hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 hover:scale-110"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/merius-ntuli-a605a3166/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-card hover:bg-card-hover text-text-secondary hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 hover:scale-110"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a 
              href="mailto:meriusterry@gmail.com"
              className="p-2.5 rounded-lg bg-card hover:bg-card-hover text-text-secondary hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 hover:scale-110"
            >
              <MdEmail className="w-5 h-5" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;