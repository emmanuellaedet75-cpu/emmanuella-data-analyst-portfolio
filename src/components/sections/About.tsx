import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Database, Activity } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="text-accentBlue" size={24} />,
      title: "Results-Driven",
      description: "Focused on delivering actionable insights that directly support business objectives and strategy."
    },
    {
      icon: <Lightbulb className="text-accentPurple" size={24} />,
      title: "Analytical Thinking",
      description: "Adept at breaking down complex datasets to identify trends, outliers, and opportunities."
    },
    {
      icon: <Database className="text-accentBlue" size={24} />,
      title: "Data Integrity",
      description: "Committed to rigorous data cleaning and validation to ensure absolute accuracy in reporting."
    },
    {
      icon: <Activity className="text-accentPurple" size={24} />,
      title: "Continuous Learner",
      description: "Bridging data analytics and computer science to build scalable, optimized database frameworks."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 sm:px-12 lg:px-24 bg-surface relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-accentBlue font-semibold uppercase tracking-wider text-sm mb-2">About Me</h3>
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">
              Transforming raw data into <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentBlue to-accentPurple">strategic value.</span>
            </h2>
            
            <div className="space-y-4 text-muted font-light leading-relaxed text-lg">
              <p>
                As a Data Analyst with a strong foundation in Computer Science, I specialize in architecting data solutions that empower organizations to make informed, evidence-based decisions. 
              </p>
              <p>
                My expertise spans the entire data lifecycle—from meticulous data extraction and cleaning using Python and Power Query, to building relational databases and interactive executive dashboards in Power BI.
              </p>
              <p>
                Currently advancing my academic background with a Postgraduate Diploma in Computer Science, my research focuses on optimizing database frameworks for e-commerce. I am ready to bring my hybrid skill set of technical rigor and business acumen to a forward-thinking analytics team.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Value Props */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="glass-card p-6 rounded-2xl flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-primary">{value.title}</h4>
                <p className="text-sm text-muted leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
