import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';

const Certifications = () => {
  const certifications = [

    {
      title: "Power BI for Beginners",
      issuer: "Simplilearn",
      date: "2026",
      icon: <Award className="text-accentPurple" size={24} />
    },
    {
      title: "Data Entry Certification",
      issuer: "Professional Training",
      date: "Completed",
      icon: <Award className="text-accentBlue" size={24} />
    },
    {
      title: "Data Analytics Professional Training",
      issuer: "Start Innovation Hub",
      date: "Currently Completing",
      icon: <ShieldCheck className="text-accentBlue" size={24} />
    }
  ];

  return (
    <section id="certifications" className="py-24 px-6 sm:px-12 lg:px-24 bg-surface relative">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-accentBlue font-semibold uppercase tracking-wider text-sm mb-2">Credentials</h3>
          <h2 className="text-3xl md:text-5xl font-bold text-primary">Licenses & Certifications</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="glass-card p-8 rounded-2xl flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {cert.icon}
              </div>
              <h4 className="text-xl font-bold text-primary mb-2">{cert.title}</h4>
              <p className="text-secondary font-medium mb-1">{cert.issuer}</p>
              <p className="text-sm text-muted">{cert.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
