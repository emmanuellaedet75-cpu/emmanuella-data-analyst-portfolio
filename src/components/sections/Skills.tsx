import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [

    {
      title: "Data Analysis",
      skills: [
        "Microsoft Excel",
        "Power BI",
        "Power Query",
        "Data Cleaning",
        "Data Visualization",
        "Dashboard Development"
      ]
    },
    {
      title: "Database",
      skills: [
        "MySQL",
        "SQL Queries",
        "Relational Database Design",
        "ERD Modeling",
        "Database Normalization",
        "Data Modeling"
      ]
    },
    {
      title: "Programming",
      skills: [
        "Python",
        "JavaScript",
        "TypeScript",
        "React",
        "HTML5",
        "Tailwind CSS"
      ]
    },
    {
      title: "Business Intelligence",
      skills: [
        "DAX",
        "Business Reporting",
        "KPI Development",
        "Data Storytelling",
        "Trend Analysis",
        "Decision Support"
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        "VS Code",
        "Git",
        "GitHub",
        "Jupyter Notebook",
        "Microsoft Office",
        "Vite"
      ]
    },
    {
      title: "Professional Skills",
      skills: [
        "Analytical Thinking",
        "Problem Solving",
        "Attention to Detail",
        "Communication",
        "Team Collaboration",
        "Continuous Learning"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 px-6 sm:px-12 lg:px-24 bg-background relative overflow-hidden">

      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accentPurple/5 rounded-full blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h3 className="text-accentBlue font-semibold uppercase tracking-wider text-sm mb-2">Core Competencies</h3>
          <h2 className="text-3xl md:text-5xl font-bold text-primary">Technical Arsenal</h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card p-8 rounded-2xl group"
            >
              <h4 className="text-xl font-semibold text-secondary mb-6 pb-4 border-b border-white/10 group-hover:border-accentBlue/50 transition-colors duration-300">
                {category.title}
              </h4>
              <ul className="space-y-3">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center text-muted group-hover:text-primary transition-colors duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-accentPurple mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
