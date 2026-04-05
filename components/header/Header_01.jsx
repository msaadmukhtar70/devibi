'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../navbar/Navbar';
import Devibilogo from '../logo/DevibiLogo';

const Header_01 = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header
      className='site-header site-header--absolute is--white py-4'
      id='sticky-menu'
    >
      <div className='global-container'>
        <div className='header-shell liquid-glass flex items-center justify-between gap-x-8 rounded-[24px] px-4 py-3 lg:px-6'>
          {/* Header Logo */}
          <Devibilogo />
          {/* Header Logo */}
          {/* Header Navigation */}
          <Navbar mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} />
          {/* Header Navigation */}
          {/* Header User Event */}
          <div className='flex items-center gap-6'>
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
                className='mobile-menu-trigger is-black rounded-full border border-black/10 bg-white/70 backdrop-blur-sm'
                aria-label='Open menu'
              >
                <span />
              </button>
            </div>
          </div>
          {/* Header User Event */}
        </div>
      </div>
    </header>
  );
};

export default Header_01;
