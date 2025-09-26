'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, UserCircle } from 'lucide-react';
import { AppSidebar } from '@/components/app-sidebar';
import { usePathname } from 'next/navigation';
import { Logo } from './logo';

const getTitleFromPathname = (pathname: string) => {
  if (pathname === '/') return 'Dashboard';
  const title = pathname.split('/').pop()?.replace('-', ' ') ?? 'Dashboard';
  return title.charAt(0).toUpperCase() + title.slice(1);
};


export function AppHeader() {
    const pathname = usePathname();
    const pageTitle = getTitleFromPathname(pathname);
  
    return (
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline" className="sm:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="sm:max-w-xs p-0">
             <div className="p-4 border-b">
                <Logo />
             </div>
             <AppSidebar />
          </SheetContent>
        </Sheet>
        <div className="flex-1">
          <h1 className="font-headline text-xl font-semibold">{pageTitle}</h1>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
               <Avatar>
                  <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User" data-ai-hint="user avatar" />
                  <AvatarFallback><UserCircle /></AvatarFallback>
                </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
    );
  }
  