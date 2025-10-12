import Link from 'next/link'
import React from 'react'
import Image from 'next/image'

function Logo() {
  return (
    <Link 
      href="/" 
      className="z-20 flex items-center gap-3"
    >
      {/* <Image 
        src="https://felykcptdmtsqsblrrnu.supabase.co/storage/v1/object/public/other-images/logo-160px.png" 
        alt="Art Costa Logo" 
        width={50} 
        height={50}
        className="w-full h-auto"
      /> */}
      <div className="flex flex-col leading-tight">
        <h2 className="text-2xl font-semibold">Art Costa</h2>
        <p className="text-muted-foreground text-sm">Cardboard Sculpture</p>
      </div>
    </Link>
  )
}

export default Logo
