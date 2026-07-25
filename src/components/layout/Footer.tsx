import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/10 bg-surface">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted text-sm">
          © {new Date().getFullYear()} Emmanuella Edet. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/emmanuella-edet" target="_blank" rel="noreferrer" className="text-sm font-medium text-secondary hover:text-primary transition-colors">
            LinkedIn
          </a>
          <a href="#" className="text-sm font-medium text-secondary hover:text-primary transition-colors">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
