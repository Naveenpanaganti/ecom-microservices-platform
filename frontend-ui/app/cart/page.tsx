'use client';

import { useCartStore } from '@/app/store/cartStore';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShoppingCart, Tag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartPage() {
  const { items, removeFromCart, increaseQty, decreaseQty, isHydrated } = useCartStore();
  const router = useRouter();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 999 ? 0 : subtotal > 0 ? 99 : 0;
  const total = subtotal + shipping;

  if (!isHydrated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center gap-8 py-24 text-center"
        >
          <div className="flex h-32 w-32 items-center justify-center rounded-[2.5rem] bg-muted">
            <ShoppingCart className="h-16 w-16 text-muted-foreground/30" />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tighter">Your Bag is Empty</h1>
            <p className="mt-3 text-base font-medium text-muted-foreground">
              Looks like you haven't added anything yet.
            </p>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-3 rounded-2xl bg-foreground px-8 py-4 text-sm font-black uppercase tracking-widest text-background transition-all hover:bg-primary hover:text-primary-foreground active:scale-95"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
          {items.length} {items.length === 1 ? 'Item' : 'Items'}
        </span>
        <h1 className="text-5xl font-black tracking-tighter uppercase sm:text-6xl">Your Bag</h1>
      </motion.div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, index) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group flex items-center gap-6 rounded-3xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                {/* Product Image Placeholder */}
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-muted flex items-center justify-center">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                  ) : (
                    <ShoppingBag className="h-10 w-10 text-muted-foreground/30" />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-base truncate">{item.name}</h3>
                  {item.category && (
                    <div className="mt-1 flex items-center gap-1">
                      <Tag className="h-3 w-3 text-muted-foreground" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                        {item.category}
                      </span>
                    </div>
                  )}
                  <p className="mt-2 text-lg font-black text-primary">
                    ₹{item.price.toLocaleString()}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 rounded-2xl border border-border bg-background p-1">
                  <button
                    onClick={() => decreaseQty(item.name)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-muted disabled:opacity-30"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-black">{item.quantity}</span>
                  <button
                    onClick={() => increaseQty(item.name)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-muted"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Line Total */}
                <div className="text-right shrink-0">
                  <p className="text-xl font-black">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.name)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground opacity-0 transition-all group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="pt-4">
            <Link
              href="/products"
              className="text-sm font-black uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="sticky top-32 space-y-4"
          >
            <div className="rounded-3xl border border-border bg-card p-8">
              <h2 className="text-xl font-black uppercase tracking-tight">Order Summary</h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                  <span>Subtotal ({items.length} items)</span>
                  <span className="text-foreground font-bold">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'font-bold text-green-500' : 'font-bold text-foreground'}>
                    {shipping === 0 ? (subtotal > 0 ? 'FREE' : '—') : `₹${shipping}`}
                  </span>
                </div>
                {subtotal > 0 && subtotal < 999 && (
                  <p className="text-[10px] font-bold text-muted-foreground bg-muted/50 rounded-xl px-4 py-2">
                    Add ₹{(999 - subtotal).toLocaleString()} more for free shipping
                  </p>
                )}
                <div className="border-t border-border pt-4 flex justify-between text-xl font-black">
                  <span>Total</span>
                  <span className="text-primary">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => router.push('/checkout')}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground py-5 text-sm font-black uppercase tracking-widest text-background shadow-xl transition-all hover:bg-primary hover:text-primary-foreground active:scale-95"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
