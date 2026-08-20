import React, { useState } from "react";
import { 
  FiBook, FiBriefcase, FiCode, FiAward, 
  FiCalendar, FiMapPin, FiUsers, FiCheckCircle,
  FiTrendingUp, FiStar, FiTarget
} from "react-icons/fi";

export default function About() {
  const [activeTab, setActiveTab] = useState<"education" | "experience">("education");

  const educationBadges = [
    "Software Development",
    "Database Design",
    "Web Development",
    "Object-Oriented Programming",
    "Systems Analysis",
    "Project Management"
  ];

  const matricBadges = [
    "Bachelor's Pass",
    "Mathematics Literacy",
    "Life Sciences",
    "Agricultural Sciences",
    "Geography",
    "Siswati",
    "English"
  ];

  const internBadges = [
    "Internship",
    "Laravel",
    "React",
    "MySQL"
  ];

  const juniorBadges = [
    "Laravel",
    "React",
    "TypeScript",
    "PHP",
    "Vue.js",
    "Java",
    "PostgreSQL",
    "MySQL"
  ];

  return (
    <section id="about" className="section-padding bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">About Me</span>
          <h2 className="section-title mt-4">
            <span className="gradient-text-secondary">Qualifications & Experience</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-secondary)' }}>
            My educational background and professional journey in software development
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-[var(--bg-secondary)]/30 dark:bg-dark-800/50 p-1.5 rounded-xl inline-flex gap-2 shadow-lg shadow-purple-500/5">
            <button
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
                activeTab === "education"
                  ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/25 scale-105"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/50 dark:hover:bg-dark-700/50"
              }`}
              onClick={() => setActiveTab("education")}
            >
              <FiBook className="w-4 h-4" />
              Education
            </button>
            <button
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
                activeTab === "experience"
                  ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/25 scale-105"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/50 dark:hover:bg-dark-700/50"
              }`}
              onClick={() => setActiveTab("experience")}
            >
              <FiBriefcase className="w-4 h-4" />
              Experience
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="glass-card rounded-3xl p-8 md:p-12 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/5">
          {/* Education Tab */}
          {activeTab === "education" && (
            <div className="animate-fade-up space-y-8">
              {/* Diploma */}
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-indigo-500 opacity-20"></div>
                
                <div className="flex items-start gap-4 mb-6 relative">
                  <div className="p-3 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-xl shadow-lg shadow-purple-500/10 z-10">
                    <FiBook className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-1">
                          Diploma in Software Development
                        </h3>
                        <p className="text-lg text-purple-600 dark:text-purple-400 mb-1 flex items-center gap-2">
                          <FiMapPin className="w-4 h-4" />
                          Tshwane University of Technology (TUT)
                        </p>
                      </div>
                      <span className="px-4 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium flex items-center gap-1">
                        <FiCalendar className="w-3 h-3" />
                        Jan 2019 - Dec 2024
                      </span>
                    </div>
                    
                    <div className="mt-3 flex flex-wrap gap-2">
                      {educationBadges.map((badge, idx) => (
                        <span key={idx} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Matric / Grade 12 */}
              <div className="pt-6 border-t border-[var(--border-color)] relative">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-xl shadow-lg shadow-purple-500/10">
                    <FiAward className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-1">
                          National Senior Certificate (Matric)
                        </h3>
                        <p className="text-lg text-purple-600 dark:text-purple-400 mb-1 flex items-center gap-2">
                          <FiMapPin className="w-4 h-4" />
                          Inkunzi Secondary School
                        </p>
                      </div>
                      <span className="px-4 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium flex items-center gap-1">
                        <FiCalendar className="w-3 h-3" />
                        Completed: 2017
                      </span>
                    </div>
                    
                    <div className="mt-3 flex flex-wrap gap-2">
                      {matricBadges.map((badge, idx) => (
                        <span key={idx} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Experience Tab */}
          {activeTab === "experience" && (
            <div className="animate-fade-up space-y-8">
              {/* Software Engineer Intern */}
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-indigo-500 opacity-20"></div>
                
                <div className="flex items-start gap-4 mb-6 relative">
                  <div className="p-3 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-xl shadow-lg shadow-purple-500/10 z-10">
                    <FiBriefcase className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-1">
                          Software Engineer Intern
                        </h3>
                        <p className="text-lg text-purple-600 dark:text-purple-400 mb-1 flex items-center gap-2">
                          <FiUsers className="w-4 h-4" />
                          DIGITAL XPERTS
                        </p>
                      </div>
                      <span className="px-4 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium flex items-center gap-1">
                        <FiCalendar className="w-3 h-3" />
                        Oct 2023 - Sep 2024
                      </span>
                    </div>
                    
                    <div className="mt-3 flex flex-wrap gap-2">
                      {internBadges.map((badge, idx) => (
                        <span key={idx} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ml-16">
                  {[
                    "Developed Leave Management System using Laravel, PHP, and MySQL",
                    "Created responsive front-end components with React and Tailwind CSS",
                    "Optimized database queries and improved application performance",
                    "Collaborated on code reviews and unit testing for quality delivery"
                  ].map((item, idx) => (
                    <div key={idx}
                      className="flex items-start gap-3 bg-[var(--bg-secondary)]/20 dark:bg-dark-800/50 p-4 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 group"
                    >
                      <FiCheckCircle className="w-4 h-4 mt-0.5 text-purple-500 dark:text-purple-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-[var(--text-primary)] text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Junior Software Engineer */}
              <div className="pt-6 border-t border-[var(--border-color)] relative">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-xl shadow-lg shadow-purple-500/10">
                    <FiBriefcase className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-1">
                          Junior Software Engineer
                        </h3>
                        <p className="text-lg text-purple-600 dark:text-purple-400 mb-1 flex items-center gap-2">
                          <FiUsers className="w-4 h-4" />
                          DIGITAL XPERTS
                        </p>
                      </div>
                      <span className="px-4 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-medium flex items-center gap-1 animate-pulse">
                        <FiTrendingUp className="w-3 h-3" />
                        Oct 2024 - Present
                      </span>
                    </div>
                    
                    <div className="mt-3 flex flex-wrap gap-2">
                      {juniorBadges.map((badge, idx) => (
                        <span key={idx} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ml-16">
                  {[
                    "Leading development of enterprise-level web applications",
                    "Mentoring junior developers and conducting code reviews",
                    "Architecting scalable solutions using Laravel and React",
                    "Implementing CI/CD pipelines and automated testing"
                  ].map((item, idx) => (
                    <div key={idx}
                      className="flex items-start gap-3 bg-[var(--bg-secondary)]/20 dark:bg-dark-800/50 p-4 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 group"
                    >
                      <FiStar className="w-4 h-4 mt-0.5 text-yellow-500 dark:text-yellow-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-[var(--text-primary)] text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="glass-card rounded-3xl p-6 max-w-2xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                  <FiTarget className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-[var(--text-primary)]">Looking for opportunities</p>
                  <p className="text-xs text-[var(--text-muted)]">Open to full-time and freelance work</p>
                </div>
              </div>
              <a 
                href="#contact" 
                className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
              >
                Let's Connect
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}