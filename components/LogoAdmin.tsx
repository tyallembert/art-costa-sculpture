import Link from 'next/link'
import React from 'react'

function LogoAdmin() {
  return (
    <Link href="/" className="z-20 flex items-baseline gap-2">
      <div className="flex flex-col leading-tight">
        <h2 className="text-2xl font-semibold">Art Costa</h2>
        <p className="text-muted-foreground text-sm -mt-1">
          Cardboard Sculpture
        </p>
      </div>

      <span
        className="
          text-xl font-bold
          bg-gradient-to-r from-pink-500 via-orange-400 to-purple-400
          bg-clip-text text-transparent
          animate-gradient-x
          ml-3
        "
      >
        ADMIN
      </span>
    </Link>
  )
}

export default LogoAdmin
