import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../images/trivoxalogo.png';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          <div>
            <div className="mb-4 sm:mb-5 md:mb-6">
              <img src={logo} alt="Trivoxa logo" className="h-16 sm:h-20 md:h-24 w-auto object-contain" />
            </div>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">Professional IT training, practical learning, technical mentoring, and career development.</p>
            <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-5">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-indigo-400 transition text-xs sm:text-sm font-medium">LinkedIn</a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm md:text-base">Popular Courses</h4>
            <ul className="space-y-2 sm:space-y-2.5 md:space-y-3 text-xs sm:text-sm">
              <li><Link to="/courses/mern-full-stack-course-training" className="text-gray-400 hover:text-indigo-400">MERN Full Stack</Link></li>
              <li><Link to="/courses/mean-full-stack-course-training" className="text-gray-400 hover:text-indigo-400">MEAN Full Stack</Link></li>
              <li><Link to="/courses/java-full-stack-developer-course-training" className="text-gray-400 hover:text-indigo-400">Java Full Stack</Link></li>
              <li><Link to="/courses/python-full-stack-developer-course-training" className="text-gray-400 hover:text-indigo-400">Python Full Stack</Link></li>
              <li><Link to="/courses/playwright-automation-testing-course-training" className="text-gray-400 hover:text-indigo-400">Playwright</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm md:text-base">Career Services</h4>
            <ul className="space-y-2 sm:space-y-2.5 md:space-y-3 text-xs sm:text-sm">
              <li><Link to="/#work-support" className="text-gray-400 hover:text-indigo-400">Work Support</Link></li>
              <li><Link to="/#career-assistance" className="text-gray-400 hover:text-indigo-400">Interview Preparation</Link></li>
              <li><Link to="/#career-assistance" className="text-gray-400 hover:text-indigo-400">Resume Writing</Link></li>
              <li><Link to="/#career-assistance" className="text-gray-400 hover:text-indigo-400">Naukri Optimization</Link></li>
              <li><Link to="/#career-assistance" className="text-gray-400 hover:text-indigo-400">LinkedIn Optimization</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm md:text-base">Company</h4>
            <ul className="space-y-2 sm:space-y-2.5 md:space-y-3 text-xs sm:text-sm">
              <li><Link to="/about" className="text-gray-400 hover:text-indigo-400">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-indigo-400">Contact Us</Link></li>
              <li><Link to="/blogs" className="text-gray-400 hover:text-indigo-400">Blog</Link></li>
              <li><a href="/privacy" className="text-gray-400 hover:text-indigo-400">Privacy Policy</a></li>
              <li><a href="/terms" className="text-gray-400 hover:text-indigo-400">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm md:text-base">Contact</h4>
            <ul className="space-y-3 text-xs sm:text-sm text-gray-400">
              <li><a href="tel:+916300275894" className="hover:text-indigo-400">+91 6300275894</a></li>
              <li><Link to="/contact" className="hover:text-indigo-400">Send an inquiry</Link></li>
              <li><a href="https://wa.me/919967519024" target="_blank" rel="noreferrer" className="hover:text-indigo-400">WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 sm:pt-8 md:pt-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
            <p>© {new Date().getFullYear()} Trivoxa Technologies. All rights reserved.</p>
            <div className="flex gap-4 sm:gap-6">
              <a href="https://www.trivoxatechnologies.in/privacy" className="hover:text-indigo-400 transition">Privacy Policy</a>
              <a href="https://www.trivoxatechnologies.in/terms" className="hover:text-indigo-400 transition">Terms of Service</a>
              <a href="https://www.trivoxatechnologies.in/cookies" className="hover:text-indigo-400 transition">Cookie Policy</a>
              <Link to="/sitemap" className="hover:text-indigo-400 transition">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
