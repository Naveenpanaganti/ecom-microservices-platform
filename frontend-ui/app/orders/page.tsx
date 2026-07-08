'use client';

import { useSession } from 'next-auth/react';
import { useMyOrders } from '@/lib/hooks/useOrders';
import { Order } from '@/app/types/order';
import {
  Package, Truck, CheckCircle2, Clock, ChevronRight, AlertCircle,
  XCircle, ShoppingBag
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const STATUS_CONFIG = {
  PENDING:   { icon: Clock,         color: 'text-amber-500',  bg: 'bg-amber-50 dark:bg-amber-950/30',  label: 'Pending'   },
  CONFIRMED: { icon: Package,       color: 'text-blue-500',   bg: 'bg-blue-50 dark:bg-blue-950/30',    label: 'Confirmed' },
  SHIPPED:   { icon: Truck,         color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-950/30',label: 'Shipped'   },
  DELIVERED: { icon: CheckCircle2,  color: 'text-green-500',  bg: 'bg-green-50 dark:bg-green-950/30',  label: 'Delivered' },
  CANCELLED: { icon: XCircle,       color: 'text-red-500',    bg: 'bg-red-50 dark:bg-red-950/30',      label: 'Cancelled' },
};

function OrderCard({ order, index }: { order: Order; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.PENDING;
  const StatusIcon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="overflow-hidden rounded-[2rem] border border-border bg-card transition-shadow hover:shadow-md"
    >
      <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between md:gap-8">
        {/* Order Number */}
        <div className="min-w-0 space-y-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Order</p>
          <p className="font-mono text-sm font-bold text-foreground">
            {order.orderNumber ?? `#ORD-${String(order.id).padStart(6, '0')}`}
          </p>
        </div>

        {/* Date */}
        <div className="space-y-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date</p>
          <p className="text-sm font-bold">
            {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'short', year: 'numeric'
            }) : '—'}
          </p>
        </div>

        {/* Total */}
        <div className="space-y-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Total</p>
          <p className="text-xl font-black text-primary">
            ₹{Number(order.totalAmount).toLocaleString()}
          </p>
        </div>

        {/* Status Badge */}
        <div className={`flex items-center gap-2 self-start rounded-2xl px-4 py-2 ${cfg.bg}`}>
          <StatusIcon className={`h-4 w-4 ${cfg.color}`} />
          <span className={`text-[10px] font-black uppercase tracking-widest ${cfg.color}`}>
            {cfg.label}
          </span>
        </div>

        {/* Expand */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
        >
          {expanded ? 'Hide' : 'Details'}
          <motion.div animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronRight className="h-4 w-4" />
          </motion.div>
        </button>
      </div>

      {/* Expanded Items */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-muted/20"
          >
            <div className="p-6">
              <p className="mb-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                Items ({order.items?.length ?? 0})
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(order.items ?? []).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                      <Package className="h-5 w-5 text-muted-foreground/50" />
                    </div>
                    <div>
                      <p className="text-xs font-black line-clamp-1">
                        {/* Backend uses 'productName', old items may have 'name' */}
                        {(item as any).productName ?? (item as any).name ?? 'Product'}
                      </p>
                      <p className="text-[10px] font-medium text-muted-foreground">
                        Qty: {item.quantity} · ₹{Number(item.price).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-1 text-xs font-medium text-muted-foreground sm:grid-cols-2">
                <p><span className="font-black text-foreground">Shipping:</span> {order.shippingAddress}</p>
                <p><span className="font-black text-foreground">Phone:</span> {order.phoneNumber}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function OrderSkeleton() {
  return (
    <div className="h-28 w-full animate-pulse rounded-[2rem] bg-muted" />
  );
}

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const { data: orders = [], isLoading, error } = useMyOrders();

  if (status === 'loading') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-muted">
          <AlertCircle className="h-12 w-12 text-muted-foreground/30" />
        </div>
        <h2 className="text-3xl font-black">Sign in to view orders</h2>
        <p className="text-muted-foreground">You need to be signed in to access your order history.</p>
        <Link
          href="/login"
          className="rounded-2xl bg-foreground px-8 py-4 text-sm font-black uppercase tracking-widest text-background transition-all hover:bg-primary"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
          Track Progress
        </span>
        <h1 className="text-5xl font-black tracking-tighter uppercase sm:text-6xl">My Orders</h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground">
          Manage and track your recent purchases
        </p>
      </motion.div>

      {/* Loading */}
      {isLoading && (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <OrderSkeleton key={i} />)}
        </div>
      )}

      {/* Error */}
      {error && !isLoading && (
        <div className="rounded-[2rem] border border-destructive/20 bg-destructive/5 p-10 text-center">
          <p className="font-bold text-destructive">
            Failed to load orders. Make sure the backend is running.
          </p>
        </div>
      )}

      {/* Empty */}
      {!isLoading && !error && orders.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-6 py-24 text-center"
        >
          <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-muted">
            <ShoppingBag className="h-14 w-14 text-muted-foreground/20" />
          </div>
          <h3 className="text-2xl font-black">No orders yet</h3>
          <p className="text-muted-foreground">You haven't placed any orders yet. Start shopping!</p>
          <Link
            href="/products"
            className="rounded-2xl bg-foreground px-8 py-4 text-sm font-black uppercase tracking-widest text-background transition-all hover:bg-primary"
          >
            Start Shopping
          </Link>
        </motion.div>
      )}

      {/* Orders list */}
      {!isLoading && !error && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order, i) => (
            <OrderCard key={order.id} order={order} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
