import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, MapPin } from 'lucide-react';
import edaImg from '../../../Assets/emmanuella.edet.png';
import cvFile from '../../../Assets/Emmanuella_Augustine_Edet_DataAnalyst_CV_1.docx?url';

const Hero = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden py-20 px-6 sm:px-12 lg:px-24">

      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accentBlue/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accentPurple/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Column: Text Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/5 mb-8"
          >
            <MapPin size={14} className="text-accentBlue" />
            <span className="text-sm font-medium text-secondary tracking-wide">Uyo, Nigeria • Open to Graduate Opportunities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-2xl text-secondary font-light mb-2"
          >
            Hi, I'm
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-primary tracking-tight mb-4"
          >
            Emmanuella Augustine Edet
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-3 text-lg md:text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-accentBlue to-accentPurple mb-8"
          >
            <span>Data Analyst</span>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary/50"></span>
            <span>Computer Scientist</span>
            <span>Business Intelligent Analyst</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-4 text-base md:text-lg text-muted max-w-xl font-light leading-relaxed mb-10"
          >
            <p>
              I am a results-driven Data Analyst passionate about transforming raw data into actionable business insights. I specialize in SQL, Excel, Power BI, and Python to design dashboards, automate reporting, and support data-driven decision making. I enjoy solving complex business problems through analytical thinking and continuously expanding my technical skills.
            </p>
            <p>
              Skilled at cleaning complex datasets, building executive-level visualizations, and surfacing actionable business intelligence that drives decision-making. My expertise bridges the gap between raw data and strategic insights using SQL, Excel, and Python.
            </p>
            <p>
              Currently pursuing a Postgraduate Diploma in Computer Science with a focus on optimized database frameworks, I am passionate about applying robust analytical thinking to solve real-world problems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href={cvFile}
              download
              className="flex items-center gap-2 px-6 py-3 bg-primary text-background font-semibold rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              <Download size={18} />
              Download CV
            </a>
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 bg-card border border-white/10 text-primary font-semibold rounded-full hover:bg-white/5 hover:border-white/20 transition-all duration-300"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10 w-full max-w-xl"
          >
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-primary mb-1">5+</span>
              <span className="text-sm text-muted font-medium uppercase tracking-wider">Projects Completed</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-primary mb-1">12+</span>
              <span className="text-sm text-muted font-medium uppercase tracking-wider">Technologies Used</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-primary mb-1">2</span>
              <span className="text-sm text-muted font-medium uppercase tracking-wider">Certifications</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          className="relative lg:ml-auto flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-accentBlue/20 to-accentPurple/20 rounded-full blur-2xl animate-pulse" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl z-10 glass-card p-2"
            >
              <img
                src={edaImg}
                alt="Emmanuella Augustine Edet - Data Analyst"
                className="w-full h-full object-cover rounded-[1.5rem]"
              />
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
