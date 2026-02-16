"use client";
import Link from 'next/link'
import React, { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Logo from './Logo';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/exhibitions', label: 'Exhibitions' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation() {
  const [showing, setShowing] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const getActiveIndex = () => {
    if (pathname === '/') return 0;
    const index = navItems.findIndex((item, i) => i > 0 && pathname.startsWith(item.href));
    return index >= 0 ? index : 0;
  };

  useEffect(() => {
    const updateIndicator = () => {
      if (!navRef.current) return;
      const activeIndex = getActiveIndex();
      const links = navRef.current.querySelectorAll('a');
      const activeLink = links[activeIndex] as HTMLElement;

      if (activeLink) {
        const navRect = navRef.current.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        setIndicatorStyle({
          left: linkRect.left - navRect.left,
          width: linkRect.width,
        });
      }
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [pathname]);

  const activeIndex = getActiveIndex();

  return (
    <div className='flex justify-between items-center w-full border py-3 px-10 bg-background'>
        <Logo />
        <nav ref={navRef} className='md:flex gap-10 mr-5 hidden relative'>
            <div
              className="absolute -inset-y-1 bg-primary/10 rounded-md transition-all duration-300 ease-out"
              style={{
                left: indicatorStyle.left - 12,
                width: indicatorStyle.width + 24,
              }}
            />
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative z-10 transition-colors duration-200 ${
                  index === activeIndex ? 'text-primary font-medium' : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
        </nav>
        {/* Mobile Nav */}
        {
          showing ? (
          <nav className={`absolute ${showing ? "animate-nav-down": "animate-nav-up"} top-0 left-0 w-full h-screen bg-secondary flex flex-col items-center justify-center gap-10 z-50 transition-all`}>
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  className={`text-2xl transition-all ${
                    index === activeIndex
                      ? 'text-primary font-medium'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                  href={item.href}
                  onClick={() => setShowing(false)}
                >
                  {item.label}
                </Link>
              ))}
          </nav>
          ): null
        }
        <button className={`absolute top-5 right-4 w-8 h-8 md:hidden flex flex-col z-[60] transition-all ${showing ? "gap-0": "gap-2"}`} onClick={() => setShowing(!showing)}>
          <div className={`h-[3px] w-8 bg-primary rounded-full origin-center transition-all ${showing ? "rotate-45 absolute": ""}`}></div>
          <div className={`h-[3px] w-8 bg-primary rounded-full origin-center transition-all ${showing ? "-rotate-45 absolute": ""}`}></div>
          <div className={`h-[3px] w-8 bg-primary rounded-full ${showing ? "hidden": ""}`}></div>
        </button>
    </div>
  )
}
