'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, LayoutDashboard, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { UserNav } from './user-nav';
import { Button } from '../ui/button';

const navLinks = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/clients', label: 'Clients', icon: Users },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-64 flex-col border-r bg-card p-4 shadow-sm md:flex">
      <div className="flex items-center gap-2 px-2 pb-4 border-b mb-4">
        <Briefcase className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold font-headline text-primary">
          Client Central
        </h1>
      </div>
      <nav className="flex flex-col gap-1">
        {navLinks.map((link) => (
          <Button
            key={link.href}
            variant={pathname === link.href ? 'secondary' : 'ghost'}
            className="justify-start gap-2"
            asChild
          >
            <Link href={link.href}>
              <link.icon className="h-4 w-4" />
              <span>{link.label}</span>
            </Link>
          </Button>
        ))}
      </nav>
      <div className="mt-auto">
        <UserNav />
      </div>
    </aside>
  );
}
