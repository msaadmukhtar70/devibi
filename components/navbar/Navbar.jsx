'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  primaryNavLinks,
  servicesMegaNav,
  solutionsNav,
} from '@/lib/navigation';

const ChevronIcon = ({ className = '', open = false }) => (
  <svg
    viewBox="0 0 20 20"
    className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''} ${className}`.trim()}
    aria-hidden="true"
  >
    <path
      d="M5 7.5 10 12.5l5-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const mobileTriggerClassName =
  'nav-link-item drop-trigger flex h-[50px] w-full items-center justify-between border-b border-black/10 bg-transparent px-[15px] pr-[18px] text-left lg:h-auto lg:w-auto lg:rounded-full lg:border-0 lg:px-4 lg:py-2.5 lg:pr-4 lg:leading-none';
const mobileDrawerCtaClassName =
  'button inline-flex w-full items-center justify-center rounded-[50px] border-2 border-colorOrangyRed bg-colorOrangyRed px-6 py-4 font-dmSans text-[16px] font-bold text-white shadow-[0_8px_20px_rgba(254,51,10,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(254,51,10,0.35)] after:bg-black hover:border-black hover:text-white';

const Navbar = ({ mobileMenu, setMobileMenu, color }) => {
  const pathname = usePathname();
  const navRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const [desktopMenu, setDesktopMenu] = useState('');
  const [mobileSubMenu, setMobileSubMenu] = useState('');
  const [menuTitle, setMenuTitle] = useState('');

  const clearCloseTimeout = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const closeDesktopMenu = useCallback(() => {
    clearCloseTimeout();
    setDesktopMenu('');
  }, [clearCloseTimeout]);

  const closeAllMenus = useCallback(() => {
    clearCloseTimeout();
    setDesktopMenu('');
    setMobileSubMenu('');
    setMenuTitle('');
    setMobileMenu(false);
  }, [clearCloseTimeout, setMobileMenu]);

  const openDesktopMenu = (key) => {
    clearCloseTimeout();
    setDesktopMenu(key);
  };

  const scheduleDesktopClose = (key) => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setDesktopMenu((current) => (current === key ? '' : current));
      closeTimeoutRef.current = null;
    }, 180);
  };

  const openMobileSubMenu = (key, title) => {
    setMobileSubMenu(key);
    setMenuTitle(title);
  };

  const handleTrigger = (event, key, title) => {
    if (typeof window !== 'undefined' && window.innerWidth < 992) {
      event.preventDefault();
      openMobileSubMenu(key, title);
    }
  };

  const handleDesktopBlur = (event, key) => {
    if (typeof window !== 'undefined' && window.innerWidth < 992) {
      return;
    }

    if (!event.currentTarget.contains(event.relatedTarget)) {
      scheduleDesktopClose(key);
    }
  };

  useEffect(() => {
    closeAllMenus();
  }, [pathname, closeAllMenus]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) {
        closeDesktopMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeAllMenus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearCloseTimeout();
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeAllMenus, closeDesktopMenu, clearCloseTimeout]);

  return (
    <div className="menu-block-wrapper lg:flex lg:items-center lg:justify-center" ref={navRef}>
      <div
        onClick={closeAllMenus}
        className={`menu-overlay ${mobileMenu ? 'active' : ''}`}
      />

      <nav
        className={`menu-block ${mobileMenu ? 'active' : ''}`}
        id="append-menu-header"
        aria-label="Main navigation"
      >
        <div className={`mobile-menu-head ${mobileSubMenu ? 'active' : ''}`}>
          <button
            type="button"
            onClick={() => {
              setMobileSubMenu('');
              setMenuTitle('');
            }}
            className="go-back"
            aria-label="Back"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
              <path
                d="M12.5 5 7.5 10l5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="current-menu-title">{menuTitle || 'Menu'}</div>
          <button
            type="button"
            onClick={closeAllMenus}
            className="mobile-menu-close"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <ul className={`site-menu-main ${color || ''} nav-theme-premium`}>
          <li
            className="nav-item nav-item-has-children"
            onMouseEnter={() => openDesktopMenu('solutions')}
            onMouseLeave={() => scheduleDesktopClose('solutions')}
            onBlur={(event) => handleDesktopBlur(event, 'solutions')}
          >
            <Link
              href="/solutions"
              className={mobileTriggerClassName}
              aria-expanded={desktopMenu === 'solutions' || mobileSubMenu === 'solutions'}
              aria-haspopup="true"
              aria-controls="solutions-navigation-menu"
              onClick={(event) => handleTrigger(event, 'solutions', 'Solutions')}
            >
              <span>Solutions</span>
              <ChevronIcon open={desktopMenu === 'solutions' || mobileSubMenu === 'solutions'} />
            </Link>

            <ul
              id="solutions-navigation-menu"
              className={`sub-menu solutions-menu shape-none lg:!min-w-[760px] lg:!p-5 ${
                mobileSubMenu === 'solutions' ? 'active' : ''
              } ${
                desktopMenu === 'solutions'
                  ? 'lg:!visible lg:!opacity-100 lg:!translate-y-0 lg:!z-[99] lg:!pointer-events-auto'
                  : ''
              }`}
              onMouseEnter={() => openDesktopMenu('solutions')}
              onMouseLeave={() => scheduleDesktopClose('solutions')}
            >
              <li className="hidden border-0 p-0 lg:block">
                <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
                  <div className="rounded-[24px] border border-black/8 bg-[linear-gradient(160deg,rgba(254,51,10,0.12),rgba(255,255,255,0.92))] p-6 shadow-[0_18px_45px_rgba(25,25,25,0.08)]">
                    <span className="inline-flex items-center rounded-full border border-black/8 bg-white/80 px-3 py-1 font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/55">
                      Solutions
                    </span>
                    <h3 className="mt-4 font-raleway text-[28px] font-bold leading-[1.15] text-black">
                      Built around your business model
                    </h3>
                    <p className="mt-3 font-dmSans text-[15px] leading-7 text-black/68">
                      Choose the path that fits your market, your users and the workflows you need us to ship well.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {solutionsNav.map((item, index) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="solutions-menu-card group flex min-h-[210px] min-w-0 flex-col rounded-[22px] border border-black/8 bg-white/74 p-5 text-left shadow-[0_14px_36px_rgba(25,25,25,0.06)] transition-all duration-200 hover:-translate-y-0.5"
                        onClick={closeAllMenus}
                      >
                        <div className="inline-flex items-center gap-3 self-start">
                          <span className="font-dmSans text-[12px] font-semibold tracking-[0.12em] text-[#FE330A]">
                            0{index + 1}
                          </span>
                          <span className="font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/40 transition-colors duration-200 group-hover:text-[#FE330A]">
                            Solution
                          </span>
                        </div>
                        <div className="mt-5 flex flex-1 flex-col">
                          <span className="block font-raleway text-[20px] font-bold leading-[1.2] text-black">
                            {item.title}
                          </span>
                          <span className="mt-3 block font-dmSans text-[14px] leading-6 text-black/65">
                            {item.description}
                          </span>
                        </div>
                        <span className="mt-5 inline-flex self-start items-center gap-2 font-dmSans text-[13px] font-semibold text-black/72 transition-colors duration-200 group-hover:text-[#FE330A]">
                          Learn more
                          <span aria-hidden="true">→</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </li>

              {solutionsNav.map((item) => (
                <li
                  key={item.href}
                  className="sub-menu--item !border-0 !py-0 lg:hidden"
                >
                  <Link
                    href={item.href}
                    className="block rounded-[18px] px-5 py-4 transition-colors hover:bg-colorLinenRuffle"
                    onClick={closeAllMenus}
                  >
                    <span className="font-raleway text-[18px] font-bold text-black">
                      {item.title}
                    </span>
                    <span className="mt-1 block font-dmSans text-[14px] text-colorCodGray">
                      {item.description}
                    </span>
                  </Link>
                </li>
              ))}

              <li className="border-0 px-5 pb-5 pt-3 lg:hidden">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 font-dmSans text-[14px] font-semibold text-black transition-colors hover:text-colorOrangyRed"
                  onClick={closeAllMenus}
                >
                  View all solutions
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </li>

          <li
            className="nav-item nav-item-has-children has-megamenu"
            onMouseEnter={() => openDesktopMenu('services')}
            onMouseLeave={() => scheduleDesktopClose('services')}
            onBlur={(event) => handleDesktopBlur(event, 'services')}
          >
            <Link
              href="/services"
              className={mobileTriggerClassName}
              aria-expanded={desktopMenu === 'services' || mobileSubMenu === 'services'}
              aria-haspopup="true"
              aria-controls="services-navigation-menu"
              onClick={(event) => handleTrigger(event, 'services', 'Services')}
            >
              <span>Services</span>
              <ChevronIcon open={desktopMenu === 'services' || mobileSubMenu === 'services'} />
            </Link>

            <ul
              id="services-navigation-menu"
              className={`sub-menu megamenu services-menu shape-none ${
                mobileSubMenu === 'services' ? 'active' : ''
              } ${
                desktopMenu === 'services'
                  ? 'lg:!visible lg:!opacity-100 lg:!translate-x-[-50%] lg:!translate-y-0 lg:!z-[99] lg:!pointer-events-auto'
                  : ''
              }`}
              onMouseEnter={() => openDesktopMenu('services')}
              onMouseLeave={() => scheduleDesktopClose('services')}
            >
              <li className="hidden border-0 p-0 lg:block">
                <div className="space-y-5">
                  <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
                    <div className="rounded-[24px] border border-black/8 bg-[linear-gradient(160deg,rgba(254,51,10,0.12),rgba(255,255,255,0.94))] p-6 shadow-[0_18px_45px_rgba(25,25,25,0.08)]">
                      <span className="inline-flex items-center rounded-full border border-black/8 bg-white/80 px-3 py-1 font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/55">
                        Services
                      </span>
                      <h3 className="mt-4 max-w-[14ch] font-raleway text-[28px] font-bold leading-[1.15] text-black">
                        Strategy, build and growth in one place
                      </h3>
                    </div>

                    <div className="rounded-[24px] border border-black/8 bg-white/70 p-6 shadow-[0_18px_45px_rgba(25,25,25,0.06)]">
                      <p className="font-dmSans text-[15px] leading-7 text-black/68">
                        Pick the service track that matches your stage, your team and the momentum you want to create.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-3">
                    {servicesMegaNav.map((column, index) => (
                      <div
                        key={column.key}
                        className="single-dropdown-block services-menu-column rounded-[22px] border border-black/8 bg-white/74 p-5 shadow-[0_14px_36px_rgba(25,25,25,0.06)]"
                      >
                        <div className="inline-flex items-center gap-3">
                          <span className="font-dmSans text-[12px] font-semibold tracking-[0.12em] text-[#FE330A]">
                            0{index + 1}
                          </span>
                          <span className="font-dmSans text-[11px] font-semibold uppercase tracking-[0.14em] text-black/40">
                            {column.title}
                          </span>
                        </div>
                        <ul className="mt-5 space-y-2">
                        {column.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="mega-drop-menu-item services-menu-link !rounded-[14px] !px-4 !py-3 !font-dmSans !font-medium"
                              onClick={closeAllMenus}
                            >
                              <span>{item.title}</span>
                              <span aria-hidden="true">↗</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                </div>
              </li>

              {servicesMegaNav.map((column) => (
                <li
                  key={`${column.key}-mobile`}
                  className="border-0 px-5 py-0 lg:hidden"
                >
                  <p className="pt-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-black/45">
                    {column.title}
                  </p>
                  <ul className="mt-2">
                    {column.items.map((item) => (
                      <li key={item.href} className="sub-menu--item">
                        <Link href={item.href} onClick={closeAllMenus}>
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}

              <li className="border-0 px-5 pb-5 pt-3 lg:hidden">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 font-dmSans text-[14px] font-semibold text-black transition-colors hover:text-colorOrangyRed"
                  onClick={closeAllMenus}
                >
                  View all services
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </li>

          {primaryNavLinks.map((item) => (
            <li key={item.href} className="nav-item">
              <Link
                href={item.href}
                className="nav-link-item lg:rounded-full lg:px-4 lg:py-2.5 lg:leading-none"
                onClick={closeAllMenus}
              >
                {item.title}
              </Link>
            </li>
          ))}

          <li className="border-0 px-5 pb-10 pt-6 lg:hidden">
            <Link
              href="/contact"
              className={mobileDrawerCtaClassName}
              onClick={closeAllMenus}
            >
              Start a Project
            </Link>
          </li>

        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
