'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '../navbar/Navbar';
import Devibilogo from '../logo/DevibiLogo';

const Header_01 = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = mobileMenu ? 'hidden' : originalOverflow;

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileMenu]);

  return (
    <header
      className='site-header site-header--absolute is--white py-4'
      id='sticky-menu'
    >
      <div className='global-container'>
        <div className='header-shell liquid-glass flex items-center justify-between gap-x-4 rounded-[24px] px-3 py-3 sm:px-4 lg:gap-x-8 lg:px-6'>
          {/* Header Logo */}
          <Devibilogo />
          {/* Header Logo */}
          {/* Header Navigation */}
          <div className='hidden lg:flex lg:flex-1 lg:items-center lg:justify-center'>
            <Navbar mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} />
          </div>
          {/* Header Navigation */}
          {/* Header User Event */}
          <div className='flex shrink-0 items-center gap-3 sm:gap-4 lg:gap-6'>
            <Link
              href='/contact'
              className='button hidden rounded-[50px] border-black bg-black text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white lg:inline-block'
            >
              Start a Project
            </Link>
            {/* Responsive Off-canvas Menu Button */}
            <div className='block lg:hidden'>
              <button
                type='button'
                onClick={() => setMobileMenu(true)}
                className='mobile-menu-trigger is-black rounded-full border border-black/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(255,248,244,0.82))] shadow-[0_10px_24px_rgba(25,25,25,0.08)] backdrop-blur-sm'
                aria-label='Open menu'
              >
                <span className='sr-only'>Open menu</span>
                <span className='mobile-menu-trigger__icon' aria-hidden='true'>
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>
          {/* Header User Event */}
        </div>

        <div className='lg:hidden'>
          <Navbar mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} />
        </div>
      </div>
    </header>
  );
};

export default Header_01;
