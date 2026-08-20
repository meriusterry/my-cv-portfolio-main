import React, { useState } from "react";
import { 
  FiCode, FiSmartphone, FiLayout, FiDatabase, FiGlobe, FiCloud, 
  FiArrowRight, FiZap, FiShield, FiTrendingUp 
} from "react-icons/fi";

export default function Services() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const services = [
    { 
      id: 1, 
      title: "Web Development", 
      description: "Full-stack web applications using React, Laravel, and modern technologies.",
      icon: FiCode,
      gradient: "from-purple-500 to-indigo-600",
      features: ["React.js", "Laravel", "TypeScript", "Tailwind CSS"],
      color: "purple"
    },
    { 
      id: 2, 
      title: "Mobile Development", 
      description: "Native Android applications built with Kotlin and modern mobile practices.",
      icon: FiSmartphone,
      gradient: "from-blue-500 to-cyan-600",
      features: ["Kotlin", "Android Studio", "Firebase", "Material Design"],
      color: "blue"
    },
    { 
      id: 3, 
      title: "UI/UX Design", 
      description: "Beautiful, responsive interfaces with Tailwind CSS and component libraries.",
      icon: FiLayout,
      gradient: "from-pink-500 to-rose-600",
      features: ["Figma", "Tailwind", "Responsive", "Prototyping"],
      color: "pink"
    },
    { 
      id: 4, 
      title: "Database Design", 
      description: "Efficient database architecture with MySQL, MongoDB, and optimization.",
      icon: FiDatabase,
      gradient: "from-orange-500 to-amber-600",
      features: ["MySQL", "MongoDB", "Optimization", "Data Modeling"],
      color: "orange"
    },
    { 
      id: 5, 
      title: "API Development", 
      description: "RESTful API design and implementation with authentication and security.",
      icon: FiGlobe,
      gradient: "from-green-500 to-emerald-600",
      features: ["RESTful", "Authentication", "Security", "Documentation"],
      color: "green"
    },
    { 
      id: 6, 
      title: "Cloud Solutions", 
      description: "Deployment and hosting solutions on modern cloud platforms.",
      icon: FiCloud,
      gradient: "from-cyan-500 to-teal-600",
      features: ["AWS", "Azure", "CI/CD", "Scalability"],
      color: "cyan"
    },
  ];

  const getColorClasses = (color: string) => {
    const classes = {
      purple: "hover:border-purple-500/50 group-hover:shadow-purple-500/20",
      blue: "hover:border-blue-500/50 group-hover:shadow-blue-500/20",
      pink: "hover:border-pink-500/50 group-hover:shadow-pink-500/20",
      orange: "hover:border-orange-500/50 group-hover:shadow-orange-500/20",
      green: "hover:border-green-500/50 group-hover:shadow-green-500/20",
      cyan: "hover:border-cyan-500/50 group-hover:shadow-cyan-500/20",
    };
    return classes[color as keyof typeof classes] || classes.purple;
  };

  const getIconBgColor = (color: string) => {
    const classes = {
      purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
      blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
      pink: "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400",
      orange: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
      green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
      cyan: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400",
    };
    return classes[color as keyof typeof classes] || classes.purple;
  };

  return (
    <section id="services" className="section-padding bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">Services</span>
          <h2 className="section-title mt-4">
            <span className="gradient-text-secondary">What I Do</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-secondary)' }}>
            Transforming ideas into digital solutions with modern technologies
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            const isHovered = hoveredId === service.id;
            
            return (
              <div
                key={service.id}
                className={`group relative glass-card rounded-3xl p-8 transition-all duration-500 border-2 border-transparent ${getColorClasses(service.color)}`}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                  boxShadow: isHovered ? '0 20px 60px -12px rgba(139, 92, 246, 0.15)' : 'none'
                }}
              >
                {/* Icon with animated background */}
                <div className="relative mb-5">
                  <div className={`inline-flex p-4 rounded-2xl transition-all duration-500 ${getIconBgColor(service.color)} group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  
                  {/* Animated dot indicator */}
                  <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full transition-all duration-500 ${
                    isHovered ? 'bg-green-400 scale-100' : 'bg-green-400/30 scale-75'
                  }`}>
                    <div className={`absolute inset-0 rounded-full animate-ping ${
                      isHovered ? 'bg-green-400/60' : 'bg-green-400/20'
                    }`}></div>
                  </div>
                </div>

                {/* Title with gradient underline */}
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-[var(--text-secondary)] leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.features.map((feature, idx) => (
                    <span 
                      key={idx}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                        isHovered 
                          ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 scale-105' 
                          : 'bg-[var(--bg-secondary)]/30 dark:bg-dark-800/50 text-[var(--text-muted)]'
                      }`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Learn More Link */}
                <div className={`flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                  isHovered 
                    ? 'text-purple-600 dark:text-purple-400 gap-3' 
                    : 'text-[var(--text-muted)]'
                }`}>
                  <span>Learn More</span>
                  <FiArrowRight className={`w-4 h-4 transition-all duration-300 ${
                    isHovered ? 'translate-x-1' : ''
                  }`} />
                </div>

                {/* Decorative gradient line on hover */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} rounded-b-3xl transition-all duration-500 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="glass-card rounded-3xl p-8 md:p-10 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-3">
              <FiZap className="w-6 h-6 text-purple-500" />
              <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                Let's Build Something Amazing
              </span>
            </div>
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-3">
              Ready to bring your ideas to life?
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              I'm available for freelance projects, full-time positions, or collaborations.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
              >
                <span>Hire Me</span>
                <FiArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#projects" 
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-purple-500 text-purple-600 dark:text-purple-400 rounded-xl font-semibold transition-all duration-300 hover:bg-purple-500 hover:text-white dark:hover:text-white hover:scale-105"
              >
                <span>View My Work</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}