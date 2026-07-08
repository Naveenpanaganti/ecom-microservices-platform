'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCartStore } from '@/app/store/cartStore';
import { Search, ShoppingCart, User, Menu, X, LayoutDashboard, PackagePlus, LogOut } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Beauty'];

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  const isAdmin = session?.roles?.some(r => ['merchant', 'app_admin'].includes(r));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setIsMenuOpen(false); }, [pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue('');
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? 'backdrop-blur-xl bg-background/80 border-b border-border shadow-sm' : 'bg-background/95'
        }`}
      >
        {/* Promo Bar */}
        <div className="bg-primary py-1.5 text-center text-[10px] font-bold tracking-widest text-primary-foreground uppercase">
          Free Shipping on Orders Over ₹999 · Use Code: ESHOP20
        </div>

        {/* Main Nav */}
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="group flex shrink-0 items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:rotate-12">
              <span className="text-lg font-black">E</span>
            </div>
            <span className="hidden text-xl font-black tracking-tighter sm:block">SHOP</span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden flex-1 max-w-xl md:block">
            <div className="relative">
              <input
                ref={searchRef}
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-2xl border border-border bg-muted/60 py-2.5 pl-11 pr-4 text-sm outline-none transition-all focus:bg-background focus:ring-2 focus:ring-primary/20"
              />
              <button type="submit" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Desktop Actions */}
          <div className="flex items-center gap-1 lg:gap-3">
            {isAdmin && (
              <Link
                href="/admin"
                className="hidden lg:flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-black uppercase tracking-widest text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <LayoutDashboard className="h-4 w-4" />
                Admin
              </Link>
            )}

            {session && (
              <Link
                href="/orders"
                className="hidden lg:flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-black uppercase tracking-widest text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                My Orders
              </Link>
            )}

            <Link
              href={session ? '/profile' : '/login'}
              className="hidden items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-black uppercase tracking-widest text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:flex"
            >
              <User className="h-4 w-4" />
              {session ? session.user?.name?.split(' ')[0] : 'Sign In'}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <ShoppingCart className="h-5 w-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[9px] font-black text-white ring-2 ring-background"
                  >
                    {cartCount > 9 ? '9+' : cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-muted lg:hidden"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Category Bar (desktop) */}
        <div className="hidden border-t border-border/50 md:block">
          <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
            <Link href="/products" className="shrink-0 text-[10px] font-black uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary">
              All Products
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/products?category=${encodeURIComponent(cat)}`}
                className="shrink-0 text-[10px] font-black uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed right-0 top-0 z-50 flex h-full w-80 flex-col border-l border-border bg-background p-6 shadow-2xl lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xl font-black tracking-tighter">MENU</span>
                <button onClick={() => setIsMenuOpen(false)} className="rounded-xl p-2 hover:bg-muted">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile search */}
              <form onSubmit={(e) => { handleSearch(e); setIsMenuOpen(false); }} className="mb-6">
                <div className="relative">
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search products..."
                    className="w-full rounded-2xl border border-border bg-muted/50 py-3 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                </div>
              </form>

              <nav className="flex flex-col gap-1">
                {[
                  { href: '/products', label: 'All Products' },
                  ...(session ? [{ href: '/orders', label: 'My Orders' }] : []),
                  ...(isAdmin ? [{ href: '/admin', label: 'Admin Dashboard' }, { href: '/merchant/add-product', label: 'Add Product' }] : []),
                  { href: session ? '/profile' : '/login', label: session ? 'Profile' : 'Sign In' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-4 py-3 text-sm font-bold transition-colors hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-4 border-t border-border pt-4">
                <p className="mb-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Categories</p>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {cat}
                  </Link>
                ))}
              </div>

              {session && (
                <div className="mt-auto pt-6">
                  <div className="mb-4 flex items-center gap-3 rounded-2xl bg-muted/50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-black">{session.user?.name}</p>
                      <p className="text-[10px] text-muted-foreground">{session.user?.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-destructive transition-colors hover:bg-destructive/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
