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
  const resourcesMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navigate = useNavigate();

  const selectedMenuCategory = courseMenuCategories.find((item) => item.label === selectedCategory)
    || courseMenuCategories[0];
  const visibleCourses = courseHubData.courses.filter((course) =>
    selectedMenuCategory.categories.includes(course.category)
  );

  const scrollMobileMenuToTop = () => {
    window.requestAnimationFrame(() => {
      mobileMenuRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const navigateMobileSubmenu = (path) => {
    setIsCoursesOpen(false);
    setIsResourcesOpen(false);
    setIsOpen(false);
    navigate(path);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const insideDesktopMenu = coursesMenuRef.current?.contains(event.target);
      const insideResourcesMenu = resourcesMenuRef.current?.contains(event.target);
      const insideMobileMenu = mobileMenuRef.current?.contains(event.target);
      if (!insideDesktopMenu && !insideResourcesMenu && !insideMobileMenu) {
        setIsCoursesOpen(false);
        setIsResourcesOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setIsCoursesOpen(false);
        setIsResourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isCoursesOpen) return undefined;
    const timer = window.setTimeout(() => {
      mobileMenuRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      document.getElementById('mobile-course-list')?.scrollTo({ top: 0, behavior: 'auto' });
      const selectedChip = document.querySelector('[data-mobile-course-category][aria-pressed="true"]');
      selectedChip?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [isOpen, isCoursesOpen, selectedCategory]);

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
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 relative">
        <div className="flex items-center justify-between h-16 sm:h-[4.5rem] md:h-20">
          <div className="flex items-center flex-shrink-0">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Trivoxa logo" className="w-[110px] sm:w-[135px] md:w-[160px] xl:w-[200px]" />
            </Link>
          </div>

          <div className="hidden xl:flex xl:items-center xl:gap-6 2xl:gap-8">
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
              <div ref={resourcesMenuRef} className="relative" onMouseEnter={() => setIsResourcesOpen(true)} onMouseLeave={() => setIsResourcesOpen(false)}>
                <button type="button" onClick={() => setIsResourcesOpen(true)} className="inline-flex items-center gap-1 px-2 py-2 text-sm text-gray-700 hover:text-indigo-600 xl:px-3 xl:text-base" aria-expanded={isResourcesOpen}>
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

          <div className="xl:hidden">
            <button
              type="button"
              onClick={() => {
                if (isOpen) {
                  setIsCoursesOpen(false);
                  setIsResourcesOpen(false);
                }
                setIsOpen(!isOpen);
              }}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-700 transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div
            id="mobile-navigation"
            ref={mobileMenuRef}
            className="fixed inset-x-0 top-16 z-[60] max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-gray-100 bg-white px-4 pb-6 pt-3 shadow-xl sm:top-[4.5rem] sm:max-h-[calc(100dvh-4.5rem)] sm:px-6 md:top-20 md:max-h-[calc(100dvh-5rem)]"
          >
            <div className="mx-auto max-w-3xl space-y-1">
              <NavLink end to="/" className={({isActive}) => isActive ? 'block rounded-lg border-l-2 border-indigo-600 bg-indigo-50 px-3 py-3 text-indigo-700 font-semibold text-sm' : 'block rounded-lg px-3 py-3 text-gray-700 text-sm hover:bg-gray-50'} onClick={() => navigateMobileSubmenu('/')}>Home</NavLink>
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setIsCoursesOpen((open) => {
                      if (!open) scrollMobileMenuToTop();
                      return !open;
                    });
                  }}
                  className="w-full flex items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-semibold text-gray-800 hover:bg-gray-50"
                  aria-expanded={isCoursesOpen}
                  aria-controls="mobile-course-list"
                >
                  All Courses
                  <FaChevronDown className={`text-xs transition-transform ${isCoursesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isCoursesOpen && (
                  <div id="mobile-course-list" className="mb-3 rounded-xl border border-gray-200 bg-gray-50 p-3 sm:p-4">
                    <NavLink
                      to="/courses"
                      onClick={() => navigateMobileSubmenu('/courses')}
                      className="mb-3 block rounded-lg bg-white px-3 py-2.5 text-sm font-bold text-indigo-700 shadow-sm"
                    >
                      View All Courses
                    </NavLink>
                    <div className="mb-3 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]" aria-label="Course categories">
                      {courseMenuCategories.map((category) => (
                      <button
                        key={category.label}
                        type="button"
                        data-mobile-course-category
                        onClick={() => {
                          setSelectedCategory(category.label);
                          window.requestAnimationFrame(() => {
                            document.getElementById('mobile-course-list')?.scrollTo({ top: 0, behavior: 'smooth' });
                          });
                        }}
                        aria-pressed={selectedCategory === category.label}
                        className={`shrink-0 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                          selectedCategory === category.label
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-300'
                        }`}
                      >
                        {category.label}
                      </button>
                      ))}
                    </div>
                    <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-gray-500">{selectedMenuCategory.label}</p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {visibleCourses.map((course) => (
                        <Link
                          key={course.id}
                          to={`/courses/${course.slug}`}
                          onClick={() => navigateMobileSubmenu(`/courses/${course.slug}`)}
                          className="flex min-h-11 items-center justify-between gap-3 rounded-lg bg-white px-3 py-2.5 text-sm font-medium text-gray-800 shadow-sm transition hover:text-indigo-700"
                        >
                          <span>{course.menuTitle || course.title.replace(' Course Training', '')}</span>
                          <FaChevronRight className="shrink-0 text-xs text-indigo-500" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="border-t border-gray-100 pt-2">
                <button type="button" onClick={() => setIsResourcesOpen((open) => !open)} aria-expanded={isResourcesOpen} aria-controls="mobile-resource-list" className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50">
                  Resources <FaChevronDown className={`text-xs transition-transform ${isResourcesOpen ? "rotate-180" : ""}`} />
                </button>
                {isResourcesOpen && (
                  <div id="mobile-resource-list" className="mb-2 grid grid-cols-1 gap-1 pl-3 sm:grid-cols-3">
                    <Link to="/blogs" onClick={() => navigateMobileSubmenu('/blogs')} className="rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-indigo-50">Blogs</Link>
                    <Link to="/placements/placed-students" onClick={() => navigateMobileSubmenu('/placements/placed-students')} className="rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-indigo-50">Placements</Link>
                    <Link to="/student-reviews" onClick={() => navigateMobileSubmenu('/student-reviews')} className="rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-indigo-50">Student Reviews</Link>
                  </div>
                )}
              </div>
              <NavLink to="/about" className={({isActive}) => isActive ? 'block rounded-lg border-l-2 border-indigo-600 bg-indigo-50 px-3 py-3 text-indigo-700 font-semibold text-sm' : 'block rounded-lg px-3 py-3 text-gray-700 text-sm hover:bg-gray-50'} onClick={() => setIsOpen(false)}>About Us</NavLink>
              <NavLink to="/contact" className={({isActive}) => isActive ? 'block rounded-lg border-l-2 border-indigo-600 bg-indigo-50 px-3 py-3 text-indigo-700 font-semibold text-sm' : 'block rounded-lg px-3 py-3 text-gray-700 text-sm hover:bg-gray-50'} onClick={() => setIsOpen(false)}>Contact Us</NavLink>
              <div className="mt-3 grid grid-cols-1 gap-2 border-t border-gray-100 pt-4 sm:grid-cols-2">
                <button onClick={handleBookDemo} className="w-full rounded-lg border border-indigo-600 bg-white px-4 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50">Book Free Demo</button>
                <button onClick={handleEnroll} className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700">Enroll Now</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
