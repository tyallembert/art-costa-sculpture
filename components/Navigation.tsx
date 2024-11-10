"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import Logo from './Logo';

export default function Navigation() {
  const [showing, setShowing] = useState(false);

  return (
    <div className='flex justify-between items-center w-full border py-3 px-10'>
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
            
          // <nav className={`absolute ${animatingUp ? "animate-nav-up": "animate-nav-down"} top-0 left-0 w-full h-screen bg-secondary flex flex-col items-center justify-center gap-10 z-10 transition-transform`}>
          <nav className={`absolute ${showing ? "animate-nav-down": "animate-nav-up"} top-0 left-0 w-full h-screen bg-secondary flex flex-col items-center justify-center gap-10 z-10 transition-all`}>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/'} onClick={() => setShowing(false)}>Work</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/about'} onClick={() => setShowing(false)}>About</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/exhibitions'} onClick={() => setShowing(false)}>Exhibitions</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/contact'} onClick={() => setShowing(false)}>Contact</Link>
          </nav>
          ): null
        }
        <button className={`absolute top-5 right-4 w-8 h-8 md:hidden flex flex-col z-20 transition-all ${showing ? "gap-0": "gap-2"}`} onClick={() => setShowing(!showing)}>
          <div className={`h-[3px] w-8 bg-primary rounded-full origin-center transition-all ${showing ? "rotate-45 absolute": null}`}></div>
          <div className={`h-[3px] w-8 bg-primary rounded-full origin-center transition-all ${showing ? "-rotate-45 absolute": null}`}></div>
          <div className={`h-[3px] w-8 bg-primary rounded-full ${showing ? "hidden": null}`}></div>
        </button>
    </div>
  )
}