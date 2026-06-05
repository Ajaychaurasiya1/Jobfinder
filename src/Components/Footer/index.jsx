import React from "react";

const footerLinks = {
  Platform: ["Browse Jobs", "Companies", "Salary Guide", "Career Advice"],
  "For Employers": ["Post a Job", "Pricing", "Employer Branding", "Recruitment Tools"],
  Company: ["About Us", "Blog", "Contact", "Privacy Policy"],
};

const Footer = () => {
  return (
    <footer className="border-t border-slate-800/60 mt-4 sm:mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="xs:col-span-2 lg:col-span-1">
            <p className="text-lg sm:text-xl font-bold">
              <span className="text-violet-400">Job</span>Portal
            </p>
            <p className="text-sm text-slate-500 mt-3 leading-relaxed max-w-sm">
              Connecting talented developers with the best opportunities in
              tech. Your next career move starts here.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-sm font-semibold text-slate-300 mb-3">
                {title}
              </p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 hover:text-violet-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 sm:mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-xs text-slate-600 text-center sm:text-left">
          <p>© 2026 JobPortal. All rights reserved.</p>
          <p>Built for developers, by developers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
