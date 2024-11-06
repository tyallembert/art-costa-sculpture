import React from 'react'
import Logo from './Logo'
import Link from 'next/link'

function Footer() {
  return (
    <footer className='flex justify-around flex-wrap items-center w-full h-[300px] p-5 border-t'>
        <Logo />
        <div className='grid'>
          <Link href={'/'} className='text-muted-foreground hover:text-primary transition-all'>Work</Link>
          <Link href={'/about'} className='text-muted-foreground hover:text-primary transition-all'>About</Link>
          <Link href={'/exhibitions'} className='text-muted-foreground hover:text-primary transition-all'>Exhibitions</Link>
        </div>
        <div className='grid justify-center'>
          <p>Want to get in touch?</p>
          <Link href={'/contact'} className='text-center text-lg p-4 rounded-lg bg-accent'>Contact Now!</Link>
        </div>
        <p className='w-full text-sm text-center'>© Art Costa Cardboard Sculpture 2024</p>
    </footer>
  )
}

export default Footer