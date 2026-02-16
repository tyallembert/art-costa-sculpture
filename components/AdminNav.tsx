"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { User, LogOut, ExternalLink } from 'lucide-react'
import LogoAdmin from './LogoAdmin';
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { createClient } from '@/utils/supabase/client'

interface AdminNavProps {
  userEmail?: string;
}

export default function AdminNav({ userEmail }: AdminNavProps) {
  const [showing, setShowing] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  const getInitials = (email?: string) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <div className='flex justify-between items-center w-full border py-3 px-10'>
        <LogoAdmin />
        <nav className='md:flex gap-10 items-center hidden'>
            <Link href={'/admin'}>Work</Link>
            <Link href={'/admin/about'}>About</Link>
            <Link href={'/admin/exhibitions'}>Exhibitions</Link>
            <Link href={'/admin/contact'}>Contact</Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    {getInitials(userEmail)}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">Admin</p>
                    <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/" className="cursor-pointer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Site
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </nav>
        {/* Mobile Nav */}
        {
          showing ? (
            
          // <nav className={`absolute ${animatingUp ? "animate-nav-up": "animate-nav-down"} top-0 left-0 w-full h-screen bg-secondary flex flex-col items-center justify-center gap-10 z-10 transition-transform`}>
          <nav className={`absolute ${showing ? "animate-nav-down": "animate-nav-up"} top-0 left-0 w-full h-screen bg-secondary flex flex-col items-center justify-center gap-10 z-10 transition-all`}>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/admin/'} onClick={() => setShowing(false)}>Work</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/admin/about'} onClick={() => setShowing(false)}>About</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/admin/exhibitions'} onClick={() => setShowing(false)}>Exhibitions</Link>
              <Link className="text-2xl text-muted-foreground hover:text-primary transition-all" href={'/admin/contact'} onClick={() => setShowing(false)}>Contact</Link>
          </nav>
          ): null
        }
        {/* Mobile controls */}
        <div className="absolute top-4 right-4 flex items-center gap-4 md:hidden z-20">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="h-8 w-8 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  {getInitials(userEmail)}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Admin</p>
                  <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/" className="cursor-pointer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Site
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button className={`w-8 h-8 flex flex-col justify-center items-center transition-all ${showing ? "gap-0": "gap-2"}`} onClick={() => setShowing(!showing)}>
            <div className={`h-[3px] w-8 bg-primary rounded-full origin-center transition-all ${showing ? "rotate-45 absolute": ""}`}></div>
            <div className={`h-[3px] w-8 bg-primary rounded-full origin-center transition-all ${showing ? "-rotate-45 absolute": ""}`}></div>
            <div className={`h-[3px] w-8 bg-primary rounded-full ${showing ? "hidden": ""}`}></div>
          </button>
        </div>
    </div>
  )
}