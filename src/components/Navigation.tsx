'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Home,
  Activity,
  Dumbbell,
  TrendingUp,
  Target,
  User,
  Menu,
  X
} from 'lucide-react';

const navigationItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    description: 'Overview of your fitness journey'
  },
  {
    name: 'Workouts',
    href: '/workouts',
    icon: Activity,
    description: 'Log and track your workouts'
  },
  {
    name: 'Exercises',
    href: '/exercises',
    icon: Dumbbell,
    description: 'Browse exercise library'
  },
  {
    name: 'Progress',
    href: '/progress',
    icon: TrendingUp,
    description: 'View your fitness progress'
  },
  {
    name: 'Goals',
    href: '/goals',
    icon: Target,
    description: 'Set and track your goals'
  },
  {
    name: 'Profile',
    href: '/profile',
    icon: User,
    description: 'Manage your profile and settings'
  }
];

export default function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/' || pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  const NavLink = ({ item, onClick }: { item: typeof navigationItems[0]; onClick?: () => void }) => {
    const Icon = item.icon;
    const active = isActive(item.href);

    return (
      <Link
        href={item.href}
        onClick={onClick}
        className={cn(
          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
          'hover:bg-accent hover:text-accent-foreground',
          active
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground'
        )}
      >
        <Icon className="h-4 w-4" />
        <span>{item.name}</span>
      </Link>
    );
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex md:flex-col md:w-64 md:bg-card md:border-r md:border-border">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Activity className="h-6 w-6 text-primary" />
            <span>FitTracker</span>
          </Link>
        </div>
        
        <div className="flex-1 px-4 pb-4">
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-border">
          <div className="text-xs text-muted-foreground">
            Track your fitness journey with precision and achieve your goals.
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        {/* Mobile Header */}
        <header className="flex items-center justify-between p-4 bg-card border-b border-border">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Activity className="h-5 w-5 text-primary" />
            <span>FitTracker</span>
          </Link>
          
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <Link 
                    href="/" 
                    className="flex items-center gap-2 font-bold text-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Activity className="h-5 w-5 text-primary" />
                    <span>FitTracker</span>
                  </Link>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex-1 p-4">
                  <div className="space-y-1">
                    {navigationItems.map((item) => (
                      <NavLink 
                        key={item.href} 
                        item={item} 
                        onClick={() => setIsMobileMenuOpen(false)}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-4 border-t border-border">
                  <div className="text-xs text-muted-foreground">
                    Track your fitness journey with precision and achieve your goals.
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </header>
      </div>

      {/* Quick Navigation Bar for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
        <div className="flex items-center justify-around py-2">
          {navigationItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 p-2 rounded-lg text-xs font-medium transition-colors',
                  active
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[10px]">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}