import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      type: "work",
      title: "Data Analyst Trainee",
      organization: "Start Innovation Hub",
      location: "Remote, Nigeria",
      period: "Jan 2026 – Present",
      achievements: [
        "Completed a six-month intensive Data Analytics training program covering Python, SQL, Microsoft Excel, Power BI, and business intelligence concepts.",
        "Developed interactive Power BI dashboards to analyze sales performance, customer behavior, and key business metrics.",
        "Applied SQL and Python to clean, transform, and analyze datasets for business decision-making.",
        "Collaborated on practical projects using real-world datasets and analytical techniques.",
        "Currently completing a capstone Data Analytics project as part of the program."
      ]
    },
    {
      type: "education",
      title: "Postgraduate Diploma in Computer Science",
      organization: "University of Uyo",
      location: "Uyo, Akwa Ibom State",
      period: "2025 – Present",
      achievements: [
        "Conducting research on the development of an optimized relational database framework for e-commerce platforms in developing economies.",
        "Designing relational database models using normalization and Entity Relationship (ER) modeling techniques.",
        "Applying database design principles to solve real-world business challenges using PAPZO Solar Company as a case study.",
        "Preparing academic reports, documentation, and project presentations as part of postgraduate research."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 sm:px-12 lg:px-24 bg-surface relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-accentBlue font-semibold uppercase tracking-wider text-sm mb-2">Professional Journey</h3>
          <h2 className="text-3xl md:text-5xl font-bold text-primary">Experience & Education</h2>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-card text-accentBlue shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg z-10">
                {exp.type === 'work' ? <Briefcase size={18} /> : <GraduationCap size={18} />}
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 md:p-8 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h4 className="text-xl md:text-2xl font-bold text-primary">{exp.title}</h4>
                  <div className="flex items-center gap-1 text-xs font-medium text-accentPurple px-3 py-1 rounded-full bg-accentPurple/10 w-fit">
                    <Calendar size={12} />
                    {exp.period}
                  </div>
                </div>
                <p className="text-secondary font-medium mb-1">{exp.organization}</p>
                <p className="text-sm text-muted mb-6">{exp.location}</p>

                <ul className="space-y-3">
                  {exp.achievements.map((item, i) => (
                    <li key={i} className="text-muted text-sm leading-relaxed flex items-start">
                      <span className="text-accentBlue mr-2 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
