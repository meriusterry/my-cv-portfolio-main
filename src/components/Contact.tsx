import React, { useState } from "react";
import { 
  FiMail, FiDownload, FiMapPin, FiPhone, FiGithub, FiLinkedin, 
  FiSend, FiMessageCircle, FiClock, FiCheckCircle, FiArrowRight,
  FiUser, FiBriefcase, FiGlobe, FiLock
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form is disabled - show a message
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactMethods = [
    { 
      icon: FiMail, 
      label: "Email", 
      value: "meriusterry@gmail.com", 
      href: "mailto:meriusterry@gmail.com",
      color: "purple",
      description: "I'll respond within 24 hours"
    },
    { 
      icon: FaWhatsapp, 
      label: "WhatsApp", 
      value: "+27 60 75 7774", 
      href: "https://wa.me/2760757774",
      color: "green",
      description: "Quickest way to reach me"
    },
    { 
      icon: FiLinkedin, 
      label: "LinkedIn", 
      value: "View Profile", 
      href: "https://www.linkedin.com/in/merius-ntuli-a605a3166/",
      color: "blue",
      description: "Connect professionally"
    },
    { 
      icon: FiGithub, 
      label: "GitHub", 
      value: "Check Projects", 
      href: "https://github.com/meriusterry",
      color: "dark",
      description: "View my code"
    },
  ];

  const getIconBgColor = (color: string) => {
    const classes = {
      purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 group-hover:bg-purple-500 group-hover:text-white dark:group-hover:bg-purple-500",
      green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 group-hover:bg-green-500 group-hover:text-white dark:group-hover:bg-green-500",
      blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:bg-blue-500 group-hover:text-white dark:group-hover:bg-blue-500",
      dark: "bg-gray-100 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400 group-hover:bg-gray-700 group-hover:text-white dark:group-hover:bg-gray-600"
    };
    return classes[color as keyof typeof classes] || classes.purple;
  };

  return (
    <section id="contact" className="section-padding bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title mt-4">
            <span className="gradient-text-secondary">Let's Connect</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-secondary)' }}>
            I'm always open to discussing new projects, creative ideas, or opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Side - Contact Methods */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactMethods.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target={item.href.startsWith('http') ? "_blank" : undefined}
                    rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                    className="group glass-card rounded-2xl p-6 text-center transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className={`inline-flex p-4 rounded-2xl transition-all duration-300 ${getIconBgColor(item.color)}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mt-3 mb-1">
                      {item.label}
                    </h3>
                    <p className="text-[var(--text-primary)] font-medium text-sm">
                      {item.value}
                    </p>
                    <p className="text-[var(--text-muted)] text-xs mt-2">
                      {item.description}
                    </p>
                    <div className="mt-3 flex items-center justify-center gap-1 text-xs text-purple-600 dark:text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span>Connect Now</span>
                      <FiArrowRight className="w-3 h-3" />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Availability Status */}
            <div className="mt-6 p-4 rounded-2xl glass-card flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <span className="w-3 h-3 bg-green-400 rounded-full inline-block animate-pulse"></span>
                  <span className="absolute inset-0 w-3 h-3 bg-green-400 rounded-full animate-ping opacity-75"></span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">Available for opportunities</p>
                  <p className="text-xs text-[var(--text-muted)]">Open to freelance, full-time, and collaborations</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <FiClock className="w-4 h-4" />
                <span>Response time: &lt; 24 hours</span>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form (Disabled) */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-6 relative">
              {/* Disabled Overlay */}
              <div className="absolute inset-0 bg-[var(--bg-primary)]/50 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center z-10">
                <div className="p-4 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 mb-3">
                  <FiLock className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-[var(--text-primary)]">Form Currently Disabled</h4>
                <p className="text-sm text-[var(--text-secondary)] text-center max-w-xs mt-1">
                  Please use the contact methods on the left to reach me. I'll get back to you within 24 hours.
                </p>
              </div>

              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <FiMessageCircle className="w-5 h-5 text-purple-500" />
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4 opacity-50 pointer-events-none">
                <div>
                  <label className="text-sm font-medium text-[var(--text-secondary)] block mb-1.5">
                    Your Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] w-4 h-4" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-secondary)]/20 dark:bg-dark-800/50 border border-[var(--border-color)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500 transition-colors duration-300"
                      disabled
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-[var(--text-secondary)] block mb-1.5">
                    Your Email
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] w-4 h-4" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-secondary)]/20 dark:bg-dark-800/50 border border-[var(--border-color)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500 transition-colors duration-300"
                      disabled
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-[var(--text-secondary)] block mb-1.5">
                    Message
                  </label>
                  <div className="relative">
                    <FiMessageCircle className="absolute left-3 top-3 text-[var(--text-muted)] w-4 h-4" />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      rows={4}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-secondary)]/20 dark:bg-dark-800/50 border border-[var(--border-color)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500 transition-colors duration-300 resize-none"
                      disabled
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled
                  className="w-full py-3 bg-gray-400 dark:bg-gray-600 text-white rounded-xl font-semibold cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <FiLock className="w-5 h-5" />
                  <span>Form Disabled</span>
                </button>
              </form>

              <p className="text-xs text-[var(--text-muted)] text-center mt-3">
                Use the contact methods on the left to get in touch
              </p>
            </div>
          </div>
        </div>

        {/* Location & Additional Info */}
        <div className="mt-12 p-6 rounded-2xl glass-card">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <FiMapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[var(--text-muted)] text-xs">Location</p>
                <p className="text-[var(--text-primary)] font-medium">Pretoria, South Africa</p>
              </div>
            </div>
            
            <div className="w-px h-10 bg-[var(--border-color)] hidden sm:block"></div>
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <FiPhone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[var(--text-muted)] text-xs">Phone</p>
                <p className="text-[var(--text-primary)] font-medium">+27 60 75 7774</p>
              </div>
            </div>
            
            <div className="w-px h-10 bg-[var(--border-color)] hidden sm:block"></div>
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <FiGlobe className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[var(--text-muted)] text-xs">Time Zone</p>
                <p className="text-[var(--text-primary)] font-medium">SAST (UTC+2)</p>
              </div>
            </div>

            <div className="w-px h-10 bg-[var(--border-color)] hidden sm:block"></div>

            <a
              href="/Terry_Merius_CV.pdf"
              download
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
            >
              <FiDownload className="w-4 h-4" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}