import React, { useRef, useState } from "react";
import { 
  FiCode, FiSmartphone, FiLayout, FiAward, FiRefreshCw, FiCloud,
  FiExternalLink, FiGithub, FiArrowLeft, FiArrowRight, FiStar,
  FiTrendingUp, FiCheckCircle, FiCalendar, FiUsers, FiZap,
  FiHeart, FiEye, FiBookOpen, FiUserCheck, FiClipboard,
  FiServer, FiShoppingCart, FiHome, FiBriefcase
} from "react-icons/fi";
import { 
  SiPhp, SiLaravel, SiMysql, SiReact, SiTailwindcss, 
  SiKotlin, SiJavascript, SiNodedotjs, SiVuedotjs,
  SiPostgresql, SiFirebase, SiTypescript
} from "react-icons/si";

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "Doc_Certifying App",
      description: "Professional document certification and verification application with secure authentication.",
      icon: FiAward,
      link: "#",
      tech: ["React", "Node.js", "MongoDB", "TypeScript"],
      category: "Featured",
      gradient: "from-yellow-500 to-orange-500",
      color: "yellow",
      featured: true
    },
    {
      id: 2,
      title: "Mashele Therapeutic",
      description: "Professional healthcare website with appointment booking and patient management system.",
      icon: FiHome,
      link: "https://www.masheletherapeutic.co.za/",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      category: "Web Development",
      gradient: "from-purple-500 to-indigo-600",
      color: "purple",
      featured: false
    },
    {
      id: 3,
      title: "Terry Tech Solutions",
      description: "Corporate portfolio showcasing services, projects, and company profile with modern design.",
      icon: FiCloud,
      link: "https://main.d15ppnycoq71xs.amplifyapp.com/#home",
      tech: ["React", "Tailwind CSS", "AWS"],
      category: "Web Development",
      gradient: "from-blue-500 to-cyan-600",
      color: "blue",
      featured: false
    },
    {
      id: 4,
      title: "Blind Assistance App",
      description: "Android application with voice commands, object detection, and navigation guidance for visually impaired.",
      icon: FiAward,
      link: "#",
      tech: ["Kotlin", "Android", "ML Kit", "Firebase"],
      category: "Featured",
      gradient: "from-purple-500 to-pink-500",
      color: "purple",
      featured: true
    },
    {
      id: 5,
      title: "Domain Registration",
      description: "Domain and SSL certificate management system with dynamic forms and AJAX integration.",
      icon: FiCloud,
      link: "#",
      tech: ["Laravel", "PHP", "AJAX", "MySQL"],
      category: "Featured",
      gradient: "from-red-500 to-pink-500",
      color: "red",
      featured: true
    },
    {
      id: 6,
      title: "LOVE2HUG-FRONTEND",
      description: "Modern e-commerce platform with product catalog, cart, and secure checkout functionality.",
      icon: FiShoppingCart,
      link: "#",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      category: "Web Development",
      gradient: "from-pink-500 to-rose-600",
      color: "pink",
      featured: false
    },
    {
      id: 7,
      title: "Delivery-send-app",
      description: "Real-time delivery tracking application with GPS integration and status updates.",
      icon: FiSmartphone,
      link: "#",
      tech: ["React", "Node.js", "Socket.io", "MongoDB"],
      category: "Web Development",
      gradient: "from-green-500 to-emerald-600",
      color: "green",
      featured: false
    },
    {
      id: 8,
      title: "School Management System",
      description: "Complete school administration system with student enrollment, grading, and attendance tracking.",
      icon: FiBookOpen,
      link: "#",
      tech: ["Laravel", "PHP", "MySQL", "Tailwind"],
      category: "Full-Stack",
      gradient: "from-blue-500 to-indigo-600",
      color: "blue",
      featured: false
    },
    {
      id: 9,
      title: "Recruitment System",
      description: "Application tracking system with candidate management, job posting, and workflow automation.",
      icon: FiUserCheck,
      link: "#",
      tech: ["Laravel", "React", "MySQL"],
      category: "Full-Stack",
      gradient: "from-cyan-500 to-teal-600",
      color: "cyan",
      featured: false
    },
    {
      id: 10,
      title: "Leave Management System",
      description: "Employee leave request system with approval workflow, calendar, and team management.",
      icon: FiCalendar,
      link: "#",
      tech: ["PHP", "Laravel", "MySQL", "Tailwind"],
      category: "Full-Stack",
      gradient: "from-green-500 to-emerald-600",
      color: "green",
      featured: false
    },
    {
      id: 11,
      title: "requisition-backend",
      description: "Backend API for requisition management with role-based access and approval workflows.",
      icon: FiServer,
      link: "#",
      tech: ["Laravel", "PHP", "MySQL", "REST API"],
      category: "Full-Stack",
      gradient: "from-gray-500 to-gray-700",
      color: "gray",
      featured: false
    },
    {
      id: 12,
      title: "company_management",
      description: "Complete company management system with employee records, departments, and reporting.",
      icon: FiBriefcase,
      link: "#",
      tech: ["Laravel", "PHP", "MySQL", "React"],
      category: "Full-Stack",
      gradient: "from-purple-500 to-indigo-600",
      color: "purple",
      featured: false
    },
    {
      id: 13,
      title: "POS System",
      description: "Point-of-sale application with inventory management, sales tracking, and reporting.",
      icon: FiLayout,
      link: "#",
      tech: ["React", "Node.js", "MySQL"],
      category: "Full-Stack",
      gradient: "from-orange-500 to-amber-600",
      color: "orange",
      featured: false
    },
    {
      id: 14,
      title: "TechnoByteSolutions",
      description: "Glucose monitoring web application with role-based access for clients and healthcare managers.",
      icon: FiRefreshCw,
      link: "#",
      tech: ["Laravel", "PHP", "MySQL"],
      category: "Web Development",
      gradient: "from-teal-500 to-cyan-600",
      color: "teal",
      featured: false
    }
  ];

  const filters = ["All", "Featured", "Web Development", "Full-Stack", "Backend"];
  
  const filteredProjects = activeFilter === "All" 
    ? projects 
    : activeFilter === "Featured"
      ? projects.filter(p => p.featured)
      : projects.filter(p => p.category === activeFilter);

  const scrollRight = () => {
    if (containerRef.current) {
      const scrollAmount = 380;
      if (containerRef.current.scrollLeft + containerRef.current.clientWidth >= containerRef.current.scrollWidth) {
        containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const scrollLeft = () => {
    if (containerRef.current) {
      const scrollAmount = 380;
      if (containerRef.current.scrollLeft === 0) {
        containerRef.current.scrollTo({ left: containerRef.current.scrollWidth, behavior: 'smooth' });
      } else {
        containerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const getColorClasses = (color: string) => {
    const classes: Record<string, string> = {
      purple: "hover:border-purple-500/50 group-hover:shadow-purple-500/20",
      blue: "hover:border-blue-500/50 group-hover:shadow-blue-500/20",
      green: "hover:border-green-500/50 group-hover:shadow-green-500/20",
      pink: "hover:border-pink-500/50 group-hover:shadow-pink-500/20",
      orange: "hover:border-orange-500/50 group-hover:shadow-orange-500/20",
      cyan: "hover:border-cyan-500/50 group-hover:shadow-cyan-500/20",
      red: "hover:border-red-500/50 group-hover:shadow-red-500/20",
      yellow: "hover:border-yellow-500/50 group-hover:shadow-yellow-500/20",
      teal: "hover:border-teal-500/50 group-hover:shadow-teal-500/20",
      gray: "hover:border-gray-500/50 group-hover:shadow-gray-500/20"
    };
    return classes[color] || classes.purple;
  };

  const getIconBgColor = (color: string) => {
    const classes: Record<string, string> = {
      purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
      blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
      green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
      pink: "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400",
      orange: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
      cyan: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400",
      red: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
      yellow: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
      teal: "bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400",
      gray: "bg-gray-100 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400"
    };
    return classes[color] || classes.purple;
  };

  const getTechIcon = (tech: string) => {
    const icons: Record<string, JSX.Element> = {
      "PHP": <SiPhp className="w-3 h-3" />,
      "Laravel": <SiLaravel className="w-3 h-3" />,
      "MySQL": <SiMysql className="w-3 h-3" />,
      "React": <SiReact className="w-3 h-3" />,
      "Tailwind": <SiTailwindcss className="w-3 h-3" />,
      "Kotlin": <SiKotlin className="w-3 h-3" />,
      "JavaScript": <SiJavascript className="w-3 h-3" />,
      "Node.js": <SiNodedotjs className="w-3 h-3" />,
      "Vue.js": <SiVuedotjs className="w-3 h-3" />,
      "PostgreSQL": <SiPostgresql className="w-3 h-3" />,
      "Firebase": <SiFirebase className="w-3 h-3" />,
      "TypeScript": <SiTypescript className="w-3 h-3" />
    };
    return icons[tech] || <FiCode className="w-3 h-3" />;
  };

  const getTechColor = (tech: string) => {
    const colors: Record<string, string> = {
      "PHP": "text-purple-500",
      "Laravel": "text-red-500",
      "MySQL": "text-blue-500",
      "React": "text-cyan-500",
      "Tailwind": "text-teal-500",
      "Kotlin": "text-purple-500",
      "JavaScript": "text-yellow-500",
      "Node.js": "text-green-500",
      "Vue.js": "text-green-500",
      "PostgreSQL": "text-blue-500",
      "Firebase": "text-orange-500",
      "TypeScript": "text-blue-500"
    };
    return colors[tech] || "text-[var(--text-muted)]";
  };

  return (
    <section id="projects" className="section-padding bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title mt-4">
            <span className="gradient-text">My Projects</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-secondary)' }}>
            A showcase of my work and projects built with modern technologies
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/25 scale-105"
                  : "bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Carousel */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 hover:scale-110 hidden lg:flex items-center justify-center"
            aria-label="Scroll left"
          >
            <FiArrowLeft className="w-5 h-5" />
          </button>

          {/* Projects Container */}
          <div 
            ref={containerRef} 
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollBehavior: 'smooth' }}
          >
            {filteredProjects.map((project) => {
              const Icon = project.icon;
              const isHovered = hoveredId === project.id;
              
              return (
                <div
                  key={project.id}
                  className={`min-w-[300px] md:min-w-[350px] max-w-[350px] snap-start transition-all duration-500 ${getColorClasses(project.color)}`}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    transform: isHovered ? 'translateY(-8px)' : 'translateY(0)'
                  }}
                >
                  <div className="glass-card rounded-3xl p-6 h-full flex flex-col border-2 border-transparent transition-all duration-500 relative overflow-hidden">
                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-lg shadow-yellow-500/30 animate-pulse">
                        <FiStar className="w-3 h-3" />
                        Featured
                      </div>
                    )}

                    {/* Gradient Top Bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}></div>

                    {/* Icon */}
                    <div className={`inline-flex p-4 rounded-2xl ${getIconBgColor(project.color)} mb-4 transition-all duration-300 ${isHovered ? 'scale-110 rotate-3' : ''}`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 line-clamp-1">
                      {project.title}
                    </h3>

                    {/* Category */}
                    <span className="text-xs font-medium text-purple-600 dark:text-purple-400 mb-3">
                      {project.category}
                    </span>
                    
                    {/* Description */}
                    <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2 flex-1">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.slice(0, 4).map((tech, idx) => (
                        <span key={idx} className={`flex items-center gap-1 px-2.5 py-1 bg-[var(--bg-secondary)]/30 dark:bg-dark-800/50 rounded-full text-xs ${getTechColor(tech)}`}>
                          {getTechIcon(tech)}
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="text-xs text-[var(--text-muted)] px-2 py-1">
                          +{project.tech.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[var(--border-color)]">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-white transition-all duration-300 hover:scale-105 bg-gradient-to-r ${project.gradient} hover:shadow-lg hover:shadow-purple-500/30`}
                      >
                        <FiExternalLink className="w-4 h-4" />
                        <span>{project.link === "#" ? "Coming Soon" : "View Project"}</span>
                      </a>
                      <button
                        className="p-2.5 rounded-xl border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500 transition-all duration-300 hover:scale-110"
                        aria-label="View on GitHub"
                      >
                        <FiGithub className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 hover:scale-110 hidden lg:flex items-center justify-center"
            aria-label="Scroll right"
          >
            <FiArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="flex justify-center gap-4 mt-8 lg:hidden">
          <button
            onClick={scrollLeft}
            className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-800/50 transition-all duration-300"
          >
            <FiArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollRight}
            className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-800/50 transition-all duration-300"
          >
            <FiArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { number: projects.length, label: "Total Projects", icon: FiCode },
            { number: "12+", label: "Technologies", icon: FiZap },
            { number: projects.filter(p => p.featured).length, label: "Featured", icon: FiStar },
            { number: "4", label: "Live Demo", icon: FiEye }
          ].map((stat, idx) => {
            const StatIcon = stat.icon;
            return (
              <div key={idx} className="glass-card rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-300">
                <div className="inline-flex p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 mb-3 group-hover:scale-110 transition-transform">
                  <StatIcon className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-[var(--text-primary)]">{stat.number}</div>
                <div className="text-sm text-[var(--text-muted)]">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <a 
            href="https://github.com/meriusterry" 
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/30"
          >
            <FiGithub className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>View All Projects on GitHub</span>
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Hide Scrollbar Styles */}
      <style>
        {`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .line-clamp-1 {
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        `}
      </style>
    </section>
  );
}