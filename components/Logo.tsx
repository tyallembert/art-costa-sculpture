import Link from 'next/link'
import React from 'react'

function Logo() {
  return (
    <Link className="z-20" href={'/'}>
        <h2 className='text-2xl font-semibold'>Art Costa</h2>
        <p className='text-muted-foreground -translate-y-2'>Cardboard Sculpture</p>
    </Link>
  )
}

export default Logo