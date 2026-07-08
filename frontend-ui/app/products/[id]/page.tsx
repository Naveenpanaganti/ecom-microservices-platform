'use client';

import { useParams, useRouter } from 'next/navigation';
import { useProduct } from '@/lib/hooks/useProducts';
import { useCartStore } from '@/app/store/cartStore';
import {
  ShoppingBag, ChevronLeft, Star, ShieldCheck, Truck, RotateCcw,
  Package, Heart, Share2, Minus, Plus
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [qty, setQty] = useState(1);

  const productId = Number(id);
  const { data: product, isLoading, error } = useProduct(productId);
  const addToCart = useCartStore((s) => s.addToCart);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < qty; i++) {
      addToCart({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl, category: product.category });
    }
    toast.success(`${qty}× ${product.name} added to bag!`);
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="animate-pulse space-y-4">
            <div className="aspect-square rounded-[2.5rem] bg-muted" />
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => <div key={i} className="aspect-square rounded-2xl bg-muted" />)}
            </div>
          </div>
          <div className="animate-pulse space-y-6 pt-8">
            <div className="h-6 w-1/3 rounded-full bg-muted" />
            <div className="h-14 w-3/4 rounded-2xl bg-muted" />
            <div className="h-10 w-1/4 rounded-2xl bg-muted" />
            <div className="h-32 w-full rounded-2xl bg-muted" />
            <div className="h-14 w-full rounded-2xl bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
        <Package className="h-16 w-16 text-muted-foreground/20" />
        <h2 className="text-2xl font-black">Product Not Found</h2>
        <Link href="/products" className="text-primary hover:underline">
          Back to Collection
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stockQuantity === 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <motion.nav
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 flex items-center gap-2 text-xs font-bold text-muted-foreground"
      >
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary">Products</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </motion.nav>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-muted">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                <Package className="h-24 w-24 text-muted-foreground/20" />
              </div>
            )}
            {isOutOfStock && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-sm">
                <span className="rounded-2xl bg-destructive px-6 py-3 text-sm font-black uppercase tracking-widest text-destructive-foreground">
                  Sold Out
                </span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`aspect-square cursor-pointer rounded-2xl bg-muted transition-all hover:ring-2 hover:ring-primary ${i === 0 ? 'ring-2 ring-primary' : 'opacity-40'}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Right - Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-4 flex flex-wrap items-center gap-3">
            {product.category && (
              <span className="rounded-full bg-primary/10 px-4 py-1 text-[10px] font-black uppercase tracking-widest text-primary">
                {product.category}
              </span>
            )}
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-xs font-black">4.9</span>
              <span className="text-xs text-muted-foreground">(128 reviews)</span>
            </div>
          </div>

          <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-3xl font-black text-primary">
            ₹{Number(product.price).toLocaleString()}
          </p>

          <div className="mt-6 border-t border-border pt-6">
            <p className="text-base font-medium leading-relaxed text-muted-foreground">
              {product.description || 'No description available.'}
            </p>
          </div>

          {/* Stock */}
          {product.stockQuantity !== undefined && (
            <div className="mt-4 flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${isOutOfStock ? 'bg-destructive' : product.stockQuantity < 5 ? 'bg-amber-500' : 'bg-green-500'}`} />
              <span className="text-xs font-bold text-muted-foreground">
                {isOutOfStock ? 'Out of stock' : product.stockQuantity < 5 ? `Only ${product.stockQuantity} left` : 'In stock'}
              </span>
            </div>
          )}

          {/* Quantity */}
          {!isOutOfStock && (
            <div className="mt-8 flex items-center gap-4">
              <span className="text-sm font-black uppercase tracking-widest text-muted-foreground">Qty</span>
              <div className="flex items-center gap-2 rounded-2xl border border-border p-1">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-muted"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-black">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-muted"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-8 flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="flex flex-1 items-center justify-center gap-3 rounded-2xl bg-foreground py-4 text-sm font-black uppercase tracking-widest text-background shadow-xl transition-all hover:bg-primary hover:text-primary-foreground active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag className="h-5 w-5" />
              {isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
            </button>
            <button
              onClick={() => {
                handleAddToCart();
                router.push('/cart');
              }}
              disabled={isOutOfStock}
              className="flex flex-1 items-center justify-center rounded-2xl border-2 border-border py-4 text-sm font-black uppercase tracking-widest transition-all hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>

          {/* Benefits */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-10">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                <RotateCcw className="h-5 w-5 text-primary" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">30-Day Returns</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Secure Pay</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
