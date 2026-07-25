import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, BarChart, Code, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Sales Performance Dashboard",
      type: "Power BI Dashboard",
      description:
        "Designed an interactive Power BI dashboard to analyze sales performance, revenue trends, profit, customer segments, and regional performance, providing actionable business insights for decision-making.",
      icon: <BarChart className="text-accentBlue" size={24} />,
      tags: ["Power BI", "DAX", "Power Query", "Data Visualization"],
      link: "#"
    },

    {
      title: "Optimized Relational Database Framework",
      type: "Database Design Project",
      description:
        "Designed and implemented an optimized relational database framework for e-commerce platforms in developing economies using MySQL, ER modeling, and database normalization. Case study: PAPZO Solar Company.",
      icon: <Code className="text-accentPurple" size={24} />,
      tags: ["MySQL", "ERD", "Database Design", "SQL"],
      link: "#"
    },

    {
      title: "Personal Portfolio Website",
      type: "React Web Application",
      description:
        "Developed a responsive personal portfolio website using React, TypeScript, Tailwind CSS, Framer Motion, and Vite to showcase projects, skills, certifications, and professional experience.",
      icon: <Code className="text-accentBlue" size={24} />,
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      link: "#"
    },

    {
      title: "Data Analytics Capstone Project",
      type: "Start Innovation Hub",
      description:
        "Currently developing a capstone data analytics project as part of the Start Innovation Hub Data Analytics Program, applying Python, SQL, Excel, and Power BI to solve real-world business problems.",
      icon: <BarChart className="text-accentPurple" size={24} />,
      tags: ["Python", "SQL", "Power BI", "Excel"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 sm:px-12 lg:px-24 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h3 className="text-accentPurple font-semibold uppercase tracking-wider text-sm mb-2">Portfolio</h3>
            <h2 className="text-3xl md:text-5xl font-bold text-primary">Featured Projects</h2>
          </div>
          <a href="#" className="flex items-center gap-2 text-secondary hover:text-primary transition-colors group">
            View GitHub <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="glass-card group overflow-hidden"
            >
              {/* Project Mockup Area (Placeholder for actual images) */}
              <div className="h-64 bg-surface w-full relative flex items-center justify-center border-b border-white/5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accentBlue/10 to-accentPurple/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-20 h-20 rounded-full bg-card shadow-2xl flex items-center justify-center border border-white/10 relative z-10"
                >
                  {project.icon}
                </motion.div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-accentBlue mb-2 block">{project.type}</span>
                    <h3 className="text-2xl font-bold text-primary">{project.title}</h3>
                  </div>
                  <a href={project.link} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-primary transition-colors">
                    <ExternalLink size={18} />
                  </a>
                </div>

                <p className="text-muted leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 text-secondary rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
