'use client';

import { useState, useMemo } from 'react';
import { useProducts } from '@/lib/hooks/useProducts';
import { useCartStore } from '@/app/store/cartStore';
import { Product } from '@/app/types/product';
import {
  Search, SlidersHorizontal, ShoppingBag, Star, Tag, Package, X
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Beauty'];
const SORT_OPTIONS = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name A-Z', value: 'name-asc' },
];

function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-[2rem] border border-border bg-card overflow-hidden">
      <div className="aspect-square bg-muted" />
      <div className="p-5 space-y-3">
        <div className="h-4 w-1/3 rounded-full bg-muted" />
        <div className="h-5 w-2/3 rounded-full bg-muted" />
        <div className="h-4 w-full rounded-full bg-muted" />
        <div className="h-10 w-full rounded-2xl bg-muted" />
      </div>
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const addToCart = useCartStore((s) => s.addToCart);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl, category: product.category });
    toast.success(`${product.name} added to bag!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/products/${product.id}`}>
        <div className="group relative overflow-hidden rounded-[2rem] border border-border bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-muted">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                <Package className="h-16 w-16 text-muted-foreground/20" />
              </div>
            )}

            {/* Badges */}
            <div className="absolute left-3 top-3 flex flex-col gap-2">
              {product.stockQuantity === 0 && (
                <span className="rounded-full bg-destructive px-3 py-1 text-[10px] font-black uppercase tracking-widest text-destructive-foreground">
                  Sold Out
                </span>
              )}
              {product.stockQuantity !== undefined && product.stockQuantity > 0 && product.stockQuantity < 5 && (
                <span className="rounded-full bg-amber-500 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                  Low Stock
                </span>
              )}
            </div>

            {/* Quick Add Overlay */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
              <button
                onClick={handleAdd}
                disabled={product.stockQuantity === 0}
                className="flex w-full items-center justify-center gap-2 bg-foreground py-3 text-xs font-black uppercase tracking-widest text-background transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" />
                {product.stockQuantity === 0 ? 'Out of Stock' : 'Quick Add'}
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-5">
            {product.category && (
              <div className="mb-2 flex items-center gap-1">
                <Tag className="h-3 w-3 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                  {product.category}
                </span>
              </div>
            )}
            <h3 className="font-black text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-1">{product.description}</p>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-lg font-black text-foreground">
                ₹{Number(product.price).toLocaleString()}
              </span>
              <button
                onClick={handleAdd}
                disabled={product.stockQuantity === 0}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ShoppingBag className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProductsPage() {
  const { data: products = [], isLoading, error } = useProducts();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [products, search, selectedCategory, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
          Our Collection
        </span>
        <h1 className="text-5xl font-black tracking-tighter uppercase sm:text-6xl">All Products</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground">
          {isLoading ? 'Loading...' : `${filtered.length} products`}
        </p>
      </motion.div>

      {/* Search & Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8 space-y-4"
      >
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-border bg-muted/50 py-3 pl-12 pr-4 text-sm font-medium outline-none transition-all focus:bg-background focus:ring-2 focus:ring-primary/20"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-2xl border border-border bg-muted/50 px-4 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-[11px] font-black uppercase tracking-widest transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                  : 'border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Error */}
      {error && (
        <div className="mb-8 rounded-2xl border border-destructive/20 bg-destructive/5 px-6 py-4 text-sm font-bold text-destructive">
          Failed to load products. Please check that the backend is running.
        </div>
      )}

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4 py-24 text-center"
        >
          <Package className="h-16 w-16 text-muted-foreground/20" />
          <h3 className="text-xl font-black">No Products Found</h3>
          <p className="text-sm text-muted-foreground">
            {search ? `No results for "${search}"` : 'No products in this category.'}
          </p>
          {search && (
            <button
              onClick={() => { setSearch(''); setSelectedCategory('All'); }}
              className="text-sm font-bold text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
