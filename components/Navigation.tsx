"use client";
import Link from 'next/link'
import React, { useState } from 'react'

type Props = {}

export default function Navigation({}: Props) {
  const [showing, setShowing] = useState(false);
  return (
    <div className='flex justify-between items-center w-full border p-3'>
        <Link href={'/'}>
            <h2 className='text-2xl font-semibold'>Art Costa</h2>
            <p className='text-muted-foreground -translate-y-2'>Cardboard Sculpture</p>
        </Link>
        <nav className='md:flex gap-10 mr-5 hidden'>
            <Link href={'/'}>Work</Link>
            <Link href={'/about'}>About</Link>
            <Link href={'/exhibitions'}>Exhibitions</Link>
        </nav>
        {/* Mobile Nav */}
        <button className='md:hidden flex flex-col gap-2' onClick={()=>setShowing(!showing)}>
          <div className='h-[2px] w-8 bg-primary rounded-full'></div>
          <div className='h-[2px] w-8 bg-primary rounded-full'></div>
          <div className='h-[2px] w-8 bg-primary rounded-full'></div>
        </button>
        {
          showing ? (
          <nav className='sm:flex gap-10 mr-5 hidden'>
              <Link href={'/'}>Work</Link>
              <Link href={'/about'}>About</Link>
              <Link href={'/exhibitions'}>Exhibitions</Link>
          </nav>
          ): null
        }
    </div>
  )
}