"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import Logo from './Logo';

export default function Navigation() {
  const [showing, setShowing] = useState(false);
  const [animatingUp, setAnimatingUp] = useState(false);

  const handleNavClick = () => {
    if (showing) {
      // If currently showing, animate down
      setAnimatingUp(true);
      setTimeout(() => {
          setShowing(false);
          setAnimatingUp(false);
      }, 300); // Adjust time to match your CSS transition duration
  } else {
      // If currently hidden, show and animate up
      setShowing(true);
      setAnimatingUp(true);
  }
  }
  return (
    <div className='flex justify-between items-center w-full border p-3'>
        <Logo />
        <nav className='md:flex gap-10 mr-5 hidden'>
            <Link href={'/'}>Work</Link>
            <Link href={'/about'}>About</Link>
            <Link href={'/exhibitions'}>Exhibitions</Link>
            <Link href={'/contact'}>Contact</Link>
        </nav>
        {/* Mobile Nav */}
        {
          showing ? (
          <nav className={`absolute ${animatingUp ? "animate-nav-up": "animate-nav-down"} top-0 left-0 w-full h-screen bg-secondary flex flex-col items-center justify-center gap-10 z-10 transition-transform`}>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/'}>Work</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/about'}>About</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/exhibitions'}>Exhibitions</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/contact'}>Contact</Link>
          </nav>
          ): null
        }
        <button className={`absolute top-5 right-4 w-8 h-8 md:hidden flex flex-col z-20 transition-all ${showing ? "gap-0": "gap-2"}`} onClick={handleNavClick}>
          <div className={`h-[3px] w-8 bg-primary rounded-full origin-center transition-all ${showing ? "rotate-45 absolute": null}`}></div>
          <div className={`h-[3px] w-8 bg-primary rounded-full origin-center transition-all ${showing ? "-rotate-45 absolute": null}`}></div>
          <div className={`h-[3px] w-8 bg-primary rounded-full ${showing ? "hidden": null}`}></div>
        </button>
    </div>
  )
}