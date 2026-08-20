import React, { useState } from "react";
import { 
  FiCode, FiGlobe, FiDatabase, FiCpu, FiTool, FiBox, 
  FiTrendingUp, FiStar, FiAward, FiUser, FiBriefcase, FiZap
} from "react-icons/fi";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories: Record<string, { 
    skills: string[]; 
    color: string; 
    icon: React.ReactNode;
    description: string;
  }> = {
    "Programming Languages": {
      skills: ["PHP", "JavaScript", "Java", "Kotlin", "C++", "Node.js"],
      color: "purple",
      icon: <FiCode className="w-5 h-5" />,
      description: "Core programming languages I work with daily"
    },
    "Web Technologies": {
      skills: ["HTML5", "CSS3", "Laravel", "React.js", "Vue.js", "Tailwind CSS"],
      color: "blue",
      icon: <FiGlobe className="w-5 h-5" />,
      description: "Modern web development stack"
    },
    "Databases": {
      skills: ["MySQL", "MongoDB"],
      color: "green",
      icon: <FiDatabase className="w-5 h-5" />,
      description: "Relational and NoSQL databases"
    },
    "Software Development": {
      skills: ["OOP", "CRUD Operations", "MVC Architecture", "RESTful APIs", "Authentication", "Testing"],
      color: "red",
      icon: <FiCpu className="w-5 h-5" />,
      description: "Software engineering best practices"
    },
    "Tools & Platforms": {
      skills: ["GitHub", "Git", "VS Code"],
      color: "cyan",
      icon: <FiTool className="w-5 h-5" />,
      description: "Essential tools for development"
    },
    "Microsoft Office": {
      skills: ["Word", "Excel", "PowerPoint"],
      color: "orange",
      icon: <FiBox className="w-5 h-5" />,
      description: "Productivity and documentation suite"
    }
  };

  const personalSkills = [
    { name: "Problem Solving", icon: <FiTrendingUp className="w-4 h-4" /> },
    { name: "Teamwork", icon: <FiUser className="w-4 h-4" /> },
    { name: "Critical Thinking", icon: <FiAward className="w-4 h-4" /> },
    { name: "Time Management", icon: <FiBriefcase className="w-4 h-4" /> },
    { name: "Adaptability", icon: <FiZap className="w-4 h-4" /> },
    { name: "Communication", icon: <FiStar className="w-4 h-4" /> },
    { name: "Creativity", icon: <FiStar className="w-4 h-4" /> }
  ];

  const categories = Object.keys(skillCategories);
  const filteredCategories = activeCategory === "all" ? categories : [activeCategory];

  const getBadgeClass = (color: string) => {
    const classes: Record<string, string> = {
      purple: "skill-badge-purple",
      blue: "skill-badge-blue",
      green: "skill-badge-green",
      yellow: "skill-badge-yellow",
      red: "skill-badge-red",
      cyan: "skill-badge-cyan",
      orange: "skill-badge-orange",
      pink: "skill-badge-pink"
    };
    return classes[color] || "skill-badge-purple";
  };

  const getColorClasses = (color: string) => {
    const classes = {
      purple: "border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600",
      blue: "border-blue-200 dark:border-blue-800 hover:border-blue-400 dark:hover:border-blue-600",
      green: "border-green-200 dark:border-green-800 hover:border-green-400 dark:hover:border-green-600",
      red: "border-red-200 dark:border-red-800 hover:border-red-400 dark:hover:border-red-600",
      cyan: "border-cyan-200 dark:border-cyan-800 hover:border-cyan-400 dark:hover:border-cyan-600",
      orange: "border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600",
      pink: "border-pink-200 dark:border-pink-800 hover:border-pink-400 dark:hover:border-pink-600"
    };
    return classes[color as keyof typeof classes] || classes.purple;
  };

  const getIconBgColor = (color: string) => {
    const classes = {
      purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
      blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
      green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
      red: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
      cyan: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400",
      orange: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
      pink: "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400"
    };
    return classes[color as keyof typeof classes] || classes.purple;
  };

  return (
    <section id="skills" className="section-padding bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">Expertise</span>
          <h2 className="section-title mt-4">
            <span className="gradient-text">My Skills</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-secondary)' }}>
            A comprehensive overview of my technical expertise and professional capabilities
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 ${
              activeCategory === "all"
                ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/25 scale-105"
                : "bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]"
            }`}
          >
            All Skills
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/25 scale-105"
                  : "bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]"
              }`}
            >
              {skillCategories[cat].icon}
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        {filteredCategories.map((category) => {
          const color = skillCategories[category].color;
          const icon = skillCategories[category].icon;
          const description = skillCategories[category].description;
          
          return (
            <div key={category} className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2.5 rounded-xl ${getIconBgColor(color)}`}>
                  {icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    {category}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">{description}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {skillCategories[category].skills.map((skill, idx) => {
                  const isHovered = hoveredSkill === skill;
                  return (
                    <span 
                      key={idx} 
                      className={`skill-badge ${getBadgeClass(color)} relative transition-all duration-300 ${
                        isHovered ? 'scale-110 shadow-lg' : ''
                      }`}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-sm opacity-60">#</span>
                        {skill}
                      </span>
                      {isHovered && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Personal Skills */}
        <div className="mt-16 pt-8 border-t border-[var(--border-color)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
              <FiUser className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                Personal Skills
              </h3>
              <p className="text-sm text-[var(--text-muted)]">Soft skills that make me an effective team player</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {personalSkills.map((skill, idx) => (
              <span
                key={idx}
                className="group px-5 py-2.5 bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 text-purple-700 dark:text-purple-300 rounded-full font-medium border border-purple-200 dark:border-purple-800 hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <span className="text-purple-500 dark:text-purple-400 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </span>
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Skill Level Indicator */}
        <div className="mt-12 p-8 rounded-3xl glass-card">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl">
                <FiTrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[var(--text-primary)]">Continuous Learning</h4>
                <p className="text-sm text-[var(--text-secondary)]">Always improving and staying up-to-date</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">2+</div>
                <div className="text-xs text-[var(--text-muted)]">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">12+</div>
                <div className="text-xs text-[var(--text-muted)]">Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">5+</div>
                <div className="text-xs text-[var(--text-muted)]">Projects</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}