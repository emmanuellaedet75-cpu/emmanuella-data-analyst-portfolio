import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 sm:px-12 lg:px-24 bg-background relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accentBlue/5 rounded-full blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Left Column: Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-accentBlue font-semibold uppercase tracking-wider text-sm mb-2">Get in touch</h3>
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">Let's Turn Data Into Better Decisions.</h2>
          <p className="text-muted text-lg font-light leading-relaxed mb-12 max-w-lg">
            I am always open to discussing data analytics opportunities, collaborations, internships, and projects. If you're looking for someone who is passionate about transforming data into meaningful insights, I'd love to hear from you.
          </p>

          <div className="space-y-6">
            <a href="mailto:emmanuella.edet75@gmail.com" className="flex items-center gap-4 text-secondary hover:text-primary transition-colors group">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center group-hover:border-accentBlue/50">
                <Mail size={20} className="text-accentBlue" />
              </div>
              <div>
                <p className="text-sm text-muted font-medium">Email</p>
                <p className="text-lg font-semibold">emmanuella.edet75@gmail.com</p>
              </div>
            </a>

            <a href="tel:+2348036734159" className="flex items-center gap-4 text-secondary hover:text-primary transition-colors group">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center group-hover:border-accentPurple/50">
                <Phone size={20} className="text-accentPurple" />
              </div>
              <div>
                <p className="text-sm text-muted font-medium">Phone</p>
                <p className="text-lg font-semibold">+234 803 673 4159</p>
              </div>
            </a>

            <div className="flex items-center gap-4 text-secondary">
              <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
                <MapPin size={20} className="text-accentBlue" />
              </div>
              <div>
                <p className="text-sm text-muted font-medium">Location</p>
                <p className="text-lg font-semibold">Uyo, Akwa Ibom, Nigeria</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 md:p-10 rounded-3xl"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-secondary ml-1">Name</label>
                <input
                  type="text"
                  className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-accentBlue/50 transition-colors"
                  placeholder="Emmanuella Edet"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-secondary ml-1">Email</label>
                <input
                  type="email"
                  className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-accentBlue/50 transition-colors"
                  placeholder="emmanuella.edet75@gmail.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary ml-1">Message</label>
              <textarea
                rows={5}
                className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-accentBlue/50 transition-colors resize-none"
                placeholder="How can I help you?"
              />
            </div>
            <button className="w-full py-4 bg-primary text-background font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
              Send Message
              <Send size={18} />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
