'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { name: 'Electronics', href: '/user/dashboard?category=electronics' },
  { name: 'Wearables', href: '/user/dashboard?category=wearables' },
  { name: 'Computers', href: '/user/dashboard?category=computers' },
  { name: 'Accessories', href: '/user/dashboard?category=accessories' },
];

export const NavLinks = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category');

  return (
    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      <Link
        href="/user/dashboard"
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
          pathname === '/user/dashboard' && !currentCategory && 'bg-muted text-primary'
        )}
      >
        <Home className="h-4 w-4" />
        All Products
      </Link>
      {categories.map((category) => (
        <Link
          key={category.name}
          href={category.href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            currentCategory === category.name.toLowerCase() && 'bg-muted text-primary'
          )}
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
};
