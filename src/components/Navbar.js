import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  FaBullhorn, FaCheckSquare, FaChevronDown, FaChevronRight,
  FaCloud, FaDesktop, FaHeadset, FaLayerGroup, FaMicrochip,
  FaGraduationCap,
} from 'react-icons/fa';
import logo from '../images/trivoxalogo.png';
import courseHubData from '../data/courseHubData.json';
import technicalCourseImage from '../images/infosection.png';
import angularCourseLogo from '../images/course-logos/angular.png';
import agenticAiCourseLogo from '../images/course-logos/agentic-ai.png';
import awsCourseLogo from '../images/course-logos/aws.png';
import databricksCourseLogo from '../images/course-logos/databricks.png';
import digitalMarketingCourseLogo from '../images/course-logos/digital-marketing.png';
import digitalMarketingAiCourseLogo from '../images/course-logos/digital-marketing-ai.png';
import generativeAiCourseLogo from '../images/course-logos/generative-ai.png';
import javaCourseLogo from '../images/course-logos/java.png';
import mernCourseLogo from '../images/course-logos/mern.png';
import playwrightCourseLogo from '../images/course-logos/playwright.png';
import pythonCourseLogo from '../images/course-logos/python.png';
import reactCourseLogo from '../images/course-logos/react.png';
import serviceNowCourseLogo from '../images/course-logos/servicenow.png';
import snowflakeCourseLogo from '../images/course-logos/snowflake.png';
import uiUxCourseLogo from '../images/course-logos/ui-ux.svg';

const courseMenuCategories = [
  { label: 'Frontend Development', icon: FaDesktop, categories: ['Frontend Development'] },
  { label: 'UI/UX Design', icon: FaDesktop, categories: ['UI/UX Design'] },
  { label: 'Full Stack Development', icon: FaLayerGroup, categories: ['Full Stack Development', 'AI & Generative AI'] },
  { label: 'Digital Marketing', icon: FaBullhorn, categories: ['Digital Marketing'] },
  { label: 'Automation Testing', icon: FaCheckSquare, categories: ['Automation Testing'] },
  { label: 'Cloud Computing', icon: FaCloud, categories: ['Cloud Computing'] },
  { label: 'ServiceNow', icon: FaMicrochip, categories: ['ServiceNow'] },
];

const courseLogoBySlug = {
  'angular-course-training': { src: angularCourseLogo, isBrandLogo: true },
  'react-js-course-training': { src: reactCourseLogo, isBrandLogo: true },
  'ui-ux-design-course-training': { src: uiUxCourseLogo, isBrandLogo: true },
  'mern-full-stack-course-training': { src: mernCourseLogo, isBrandLogo: true },
  'mean-full-stack-course-training': { src: angularCourseLogo, isBrandLogo: true },
  'java-full-stack-developer-course-training': { src: javaCourseLogo, isBrandLogo: true },
  'python-full-stack-developer-course-training': { src: pythonCourseLogo, isBrandLogo: true },
  'digital-marketing-course-training': { src: digitalMarketingCourseLogo, isBrandLogo: true },
  'playwright-automation-testing-course-training': { src: playwrightCourseLogo, isBrandLogo: true },
  'aws-cloud-computing-course-training': { src: awsCourseLogo, isBrandLogo: true },
  'servicenow-developer-course-training': { src: serviceNowCourseLogo, isBrandLogo: true },
  'devops-sre-course-training': { src: technicalCourseImage },
  'python-full-stack-ai-course-training': { src: pythonCourseLogo, isBrandLogo: true },
  'java-full-stack-ai-course-training': { src: javaCourseLogo, isBrandLogo: true },
  'generative-ai-genai-course-training': { src: generativeAiCourseLogo, isBrandLogo: true },
  'agentic-ai-course-training': { src: agenticAiCourseLogo, isBrandLogo: true },
  'snowflake-data-engineering-course-training': { src: snowflakeCourseLogo, isBrandLogo: true },
  'databricks-data-engineering-course-training': { src: databricksCourseLogo, isBrandLogo: true },
  'digital-marketing-ai-course-training': { src: digitalMarketingAiCourseLogo, isBrandLogo: true },
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Full Stack Development');
  const coursesMenuRef = useRef(null);
  const navigate = useNavigate();

  const selectedMenuCategory = courseMenuCategories.find((item) => item.label === selectedCategory)
    || courseMenuCategories[0];
  const visibleCourses = courseHubData.courses.filter((course) =>
    selectedMenuCategory.categories.includes(course.category)
  );

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (coursesMenuRef.current && !coursesMenuRef.current.contains(event.target)) {
        setIsCoursesOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsCoursesOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const scrollToForm = () => {
    navigate('/contact');
    setTimeout(() => {
      const el = document.getElementById('contact-form');
      if (el) {
        const offset = 100;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 150);
  };

  const handleBookDemo = () => { setIsOpen(false); scrollToForm(); };
  const handleEnroll = () => { setIsOpen(false); scrollToForm(); };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16 sm:h-18 md:h-20 lg:h-20">
          <div className="flex items-center flex-shrink-0">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Trivoxa logo" className="w-[120px] min-[1020px]:w-[200px]" />
            </Link>
          </div>

          <div className="hidden lg:flex lg:items-center lg:gap-6 xl:gap-8">
            <nav className="flex items-center lg:space-x-1 xl:space-x-2">
              <NavLink end to="/" className={({isActive}) => isActive ? 'px-3 xl:px-4 py-2 border-b-2 border-indigo-600 text-indigo-600 font-semibold text-sm xl:text-base' : 'text-gray-700 hover:text-indigo-600 px-3 xl:px-4 py-2 text-sm xl:text-base'}>Home</NavLink>
              <div
                ref={coursesMenuRef}
                className="relative"
                onMouseEnter={() => setIsCoursesOpen(true)}
                onMouseLeave={() => setIsCoursesOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={isCoursesOpen}
                  aria-controls="all-courses-menu"
                  onClick={() => setIsCoursesOpen(true)}
                  className="inline-flex items-center gap-2 px-3 xl:px-4 py-2.5 rounded-md bg-indigo-600 text-white font-semibold text-xs xl:text-sm shadow-sm hover:bg-indigo-700 transition"
                >
                  All Courses
                  <FaChevronDown className={`text-xs transition-transform ${isCoursesOpen ? 'rotate-180' : ''}`} />
                </button>

                {isCoursesOpen && (
                  <div
                    id="all-courses-menu"
                    className="absolute top-full w-[1055px] max-w-[calc(100vw-3rem)] bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden"
                    style={{ left: '50%', transform: 'translateX(-50%)' }}
                  >
                    <div className="grid grid-cols-[300px_1fr] min-h-[630px]">
                      <aside className="border-r border-gray-200 px-6 py-8">
                        <p className="text-sm font-extrabold tracking-[0.02em] text-indigo-950 mb-5">EXPLORE CATEGORIES</p>
                        <nav aria-label="Course categories" className="space-y-2">
                          {courseMenuCategories.map((category) => {
                            const CategoryIcon = category.icon;
                            const isSelected = selectedCategory === category.label;
                            return (
                            <button
                              key={category.label}
                              type="button"
                              onClick={() => setSelectedCategory(category.label)}
                              className={`w-full min-h-[58px] flex items-center gap-4 rounded-lg px-4 py-3 text-left transition ${
                                isSelected
                                  ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-500 font-bold'
                                  : 'text-gray-950 hover:bg-gray-50'
                              }`}
                            >
                              <CategoryIcon className={`text-2xl flex-shrink-0 ${isSelected ? 'text-indigo-600' : 'text-gray-950'}`} />
                              <span className="flex-1 text-base leading-tight">{category.label}</span>
                              <FaChevronRight className="text-base text-indigo-500" />
                            </button>
                            );
                          })}
                        </nav>
                      </aside>

                      <div className="px-8 pt-8 pb-6 flex flex-col max-h-[78vh] overflow-y-auto">
                        <h3 className="text-[32px] leading-tight font-extrabold text-indigo-950">{selectedMenuCategory.label} Courses</h3>
                        <p className="mt-1 mb-6 text-base text-gray-600">
                          {selectedMenuCategory.label === 'Full Stack Development'
                            ? 'Build modern applications, from frontend to backend.'
                            : `Explore ${selectedMenuCategory.label.toLowerCase()} courses and career-focused training.`}
                        </p>
                        {visibleCourses.length ? (
                          <div className="grid grid-cols-2 gap-3">
                            {visibleCourses.map((course) => {
                              const courseLogo = courseLogoBySlug[course.slug];
                              return (
                              <Link
                                key={course.id}
                                to={`/courses/${course.slug}`}
                                onClick={() => setIsCoursesOpen(false)}
                                className="min-h-[122px] rounded-lg border border-gray-300 px-5 py-4 flex items-center gap-4 hover:border-indigo-400 hover:bg-indigo-50/20 transition"
                              >
                                {courseLogo ? (
                                  <img
                                    src={courseLogo.src}
                                    alt={course.menuTitle || course.title}
                                    className={`flex-shrink-0 rounded-xl ${
                                      courseLogo.isBrandLogo
                                        ? 'w-16 h-16 object-contain bg-white'
                                        : 'w-24 h-16 object-cover'
                                    }`}
                                  />
                                ) : (
                                  <img src={logo} alt="" className="w-16 h-16 flex-shrink-0 object-contain" />
                                )}
                                <span className="min-w-0 flex-1">
                                  <span className="block text-[17px] font-extrabold leading-tight text-indigo-950">
                                    {course.menuTitle || course.title.replace(' Course Training', '')}
                                  </span>
                                </span>
                                <FaChevronRight className="text-base flex-shrink-0 text-indigo-500" />
                              </Link>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-3">
                            <Link to="/courses" onClick={() => setIsCoursesOpen(false)} className="min-h-[122px] rounded-lg border border-gray-300 px-5 py-4 flex items-center justify-center text-indigo-700 font-bold hover:border-indigo-400">
                              View {selectedMenuCategory.label} courses
                            </Link>
                          </div>
                        )}
                        <div className="mt-auto pt-6 flex items-center gap-3">
                          <button onClick={() => scrollToForm()} className="h-12 px-5 rounded-lg border border-gray-200 bg-gray-50 text-sm font-bold text-indigo-950 flex items-center gap-3">
                            <FaGraduationCap className="text-xl text-indigo-600" /> Online & Offline Classes
                          </button>
                          <button onClick={() => navigate('/contact')} className="h-12 px-5 rounded-lg border border-gray-200 bg-gray-50 text-sm font-bold text-indigo-950 flex items-center gap-3">
                            <FaHeadset className="text-xl text-indigo-600" /> Talk to a course advisor
                          </button>
                          <Link
                            to="/courses"
                            onClick={() => setIsCoursesOpen(false)}
                            className="ml-auto h-12 px-1 inline-flex items-center gap-2 text-base font-bold text-indigo-600"
                          >
                            View all courses <FaChevronRight className="text-sm" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="relative" onMouseEnter={() => setIsResourcesOpen(true)} onMouseLeave={() => setIsResourcesOpen(false)}>
                <button type="button" onClick={() => setIsResourcesOpen((open) => !open)} className="inline-flex items-center gap-1 px-2 py-2 text-sm text-gray-700 hover:text-indigo-600 xl:px-3 xl:text-base" aria-expanded={isResourcesOpen}>
                  Resources <FaChevronDown className="text-[10px]" />
                </button>
                {isResourcesOpen && (
                  <div className="absolute left-0 top-full w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                    <Link to="/blogs" onClick={() => setIsResourcesOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700">Blogs</Link>
                    <Link to="/placements/placed-students" onClick={() => setIsResourcesOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700">Placements</Link>
                    <Link to="/student-reviews" onClick={() => setIsResourcesOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700">Student Reviews</Link>
                  </div>
                )}
              </div>
              <NavLink to="/about" className={({isActive}) => isActive ? 'px-2 xl:px-3 py-2 border-b-2 border-indigo-600 text-indigo-600 font-semibold text-sm xl:text-base' : 'text-gray-700 hover:text-indigo-600 px-2 xl:px-3 py-2 text-sm xl:text-base'}>About Us</NavLink>
              <NavLink to="/contact" className={({isActive}) => isActive ? 'px-2 xl:px-3 py-2 border-b-2 border-indigo-600 text-indigo-600 font-semibold text-sm xl:text-base' : 'text-gray-700 hover:text-indigo-600 px-2 xl:px-3 py-2 text-sm xl:text-base'}>Contact Us</NavLink>
            </nav>
            <div className="flex items-center lg:space-x-3 xl:space-x-4">
              <button onClick={handleBookDemo} className="px-3 xl:px-4 py-2 border border-gray-200 rounded text-xs xl:text-sm text-gray-700 hover:bg-gray-50 transition">Book Demo</button>
              <button onClick={handleEnroll} className="px-3 xl:px-4 py-2 bg-orange-700 text-white rounded text-xs xl:text-sm hover:bg-orange-800 transition">Enroll</button>
            </div>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 focus:outline-none p-2">
              <svg className="w-5 sm:w-6 h-5 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden pb-3 sm:pb-4 border-t border-gray-100">
            <div className="space-y-1 sm:space-y-2">
              <NavLink end to="/" className={({isActive}) => isActive ? 'block px-3 py-2 border-l-2 border-indigo-600 text-indigo-600 font-semibold text-sm' : 'block text-gray-700 px-3 py-2 text-sm'} onClick={() => setIsOpen(false)}>Home</NavLink>
              <NavLink to="/about" className={({isActive}) => isActive ? 'block px-3 py-2 border-l-2 border-indigo-600 text-indigo-600 font-semibold text-sm' : 'block text-gray-700 px-3 py-2 text-sm'} onClick={() => setIsOpen(false)}>About</NavLink>
              <div>
                <button
                  type="button"
                  onClick={() => setIsCoursesOpen((open) => !open)}
                  className="w-full flex items-center justify-between text-gray-700 px-3 py-2 text-sm"
                  aria-expanded={isCoursesOpen}
                >
                  All Courses
                  <FaChevronDown className={`text-xs transition-transform ${isCoursesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isCoursesOpen && (
                  <div className="ml-3 mr-3 mb-2 rounded-lg border border-gray-200 bg-gray-50 p-2">
                    <NavLink
                      to="/courses"
                      onClick={() => { setIsCoursesOpen(false); setIsOpen(false); }}
                      className="block rounded px-3 py-2 text-sm font-semibold text-indigo-600"
                    >
                      View All Courses
                    </NavLink>
                    {courseMenuCategories.map((category) => (
                      <button
                        key={category.label}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(category.label);
                          navigate(category.categories[0]
                            ? `/courses?category=${encodeURIComponent(category.categories[0])}`
                            : '/courses');
                          setIsCoursesOpen(false);
                          setIsOpen(false);
                        }}
                        className="block w-full rounded px-3 py-2 text-left text-sm text-gray-700 hover:bg-white"
                      >
                        {category.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="border-t border-gray-100 pt-2">
                <button type="button" onClick={() => setIsResourcesOpen((open) => !open)} aria-expanded={isResourcesOpen} className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-gray-700">
                  Resources <FaChevronDown className={`text-xs transition-transform ${isResourcesOpen ? "rotate-180" : ""}`} />
                </button>
                {isResourcesOpen && (
                  <div className="ml-3 border-l border-gray-200 pl-2">
                    <Link to="/blogs" onClick={() => { setIsResourcesOpen(false); setIsOpen(false); }} className="block px-3 py-2 text-sm text-gray-700">Blogs</Link>
                    <Link to="/placements/placed-students" onClick={() => { setIsResourcesOpen(false); setIsOpen(false); }} className="block px-3 py-2 text-sm text-gray-700">Placements</Link>
                    <Link to="/student-reviews" onClick={() => { setIsResourcesOpen(false); setIsOpen(false); }} className="block px-3 py-2 text-sm text-gray-700">Student Reviews</Link>
                  </div>
                )}
              </div>
              <NavLink to="/about" className={({isActive}) => isActive ? 'block px-3 py-2 border-l-2 border-indigo-600 text-indigo-600 font-semibold text-sm' : 'block text-gray-700 px-3 py-2 text-sm'} onClick={() => setIsOpen(false)}>About Us</NavLink>
              <NavLink to="/contact" className={({isActive}) => isActive ? 'block px-3 py-2 border-l-2 border-indigo-600 text-indigo-600 font-semibold text-sm' : 'block text-gray-700 px-3 py-2 text-sm'} onClick={() => setIsOpen(false)}>Contact Us</NavLink>
              <div className="pt-2 sm:pt-3 border-t border-gray-100 mt-2 sm:mt-3">
                <button onClick={handleBookDemo} className="block text-gray-700 py-2 px-3 text-sm hover:text-indigo-600">Book Free Demo</button>
                <button onClick={handleEnroll} className="block mt-2 px-3 py-2 bg-orange-700 text-white rounded text-center text-sm hover:bg-orange-800 transition">Enroll Now</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
