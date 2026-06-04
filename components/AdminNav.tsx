"use client";
import Link from 'next/link'
import React, { useState, useRef, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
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

const navItems = [
  { href: '/admin', label: 'Work', exact: true },
  { href: '/admin/home', label: 'Home', exact: false },
  { href: '/admin/about', label: 'About', exact: false },
  { href: '/admin/exhibitions', label: 'Exhibitions', exact: false },
  { href: '/admin/contact', label: 'Contact', exact: false },
  { href: '/admin/submissions', label: 'Submissions', exact: false },
  { href: '/admin/stack', label: 'Anatomy', exact: false },
];

export default function AdminNav({ userEmail }: AdminNavProps) {
  const [showing, setShowing] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  const getInitials = (email?: string) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };

  const getActiveIndex = () => {
    // Check for exact match first (for /admin root)
    const exactMatch = navItems.findIndex(item => item.exact && pathname === item.href);
    if (exactMatch >= 0) return exactMatch;

    // Check for prefix match (for sub-pages)
    const prefixMatch = navItems.findIndex(item => !item.exact && pathname.startsWith(item.href));
    if (prefixMatch >= 0) return prefixMatch;

    // Default to Work if on any admin page
    return 0;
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
    <div className='flex justify-between items-center w-full border py-3 px-10'>
        <LogoAdmin />
        <nav ref={navRef} className='md:flex gap-10 items-center hidden relative'>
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

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all relative z-10">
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
          <nav className={`absolute ${showing ? "animate-nav-down": "animate-nav-up"} top-0 left-0 w-full h-screen bg-secondary flex flex-col items-center justify-center gap-10 z-10 transition-all`}>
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
