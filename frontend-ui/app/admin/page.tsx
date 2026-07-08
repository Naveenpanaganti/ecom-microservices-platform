'use client';

import { useSession } from 'next-auth/react';
import { useProducts } from '@/lib/hooks/useProducts';
import { useAllOrders } from '@/lib/hooks/useOrders';
import { useDeleteProduct, useUpdateProduct } from '@/lib/hooks/useProducts';
import { useUpdateOrderStatus } from '@/lib/hooks/useOrders';
import { Order } from '@/app/types/order';
import { Product } from '@/app/types/product';
import {
  Package, ShoppingBag, BarChart3, Users, Plus, Pencil, Trash2,
  AlertCircle, TrendingUp, Clock, CheckCircle2, Truck, XCircle,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';

const STATUS_COLORS: Record<string, string> = {
  PENDING:   'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  CONFIRMED: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  SHIPPED:   'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  DELIVERED: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  CANCELLED: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function AdminDashboard() {
  const { data: session } = useSession();
  const { data: products = [], isLoading: loadingProducts } = useProducts();
  const { data: orders = [], isLoading: loadingOrders } = useAllOrders();
  const deleteProduct = useDeleteProduct();
  const updateStatus = useUpdateOrderStatus();

  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const isAdmin = session?.roles?.some(r => ['merchant', 'app_admin'].includes(r));

  if (!session || !isAdmin) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center px-4">
        <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-destructive/10">
          <AlertCircle className="h-12 w-12 text-destructive" />
        </div>
        <h2 className="text-3xl font-black">Access Denied</h2>
        <p className="text-muted-foreground">You need admin privileges to view this page.</p>
        <Link href="/" className="rounded-2xl bg-foreground px-8 py-4 text-sm font-black uppercase tracking-widest text-background hover:bg-primary transition-all">
          Go Home
        </Link>
      </div>
    );
  }

  // Metrics
  const totalRevenue = (orders as Order[]).reduce((s, o) => s + Number(o.totalAmount), 0);
  const pendingOrders = (orders as Order[]).filter(o => o.status === 'PENDING').length;
  const lowStockProducts = (products as Product[]).filter(p => (p.stockQuantity ?? 0) < 5).length;

  const stats = [
    { label: 'Total Products', value: products.length, icon: Package, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/30' },
    { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-950/30' },
    { label: 'Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-950/30' },
    { label: 'Pending Orders', value: pendingOrders, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/30' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Admin Portal</span>
        <h1 className="text-4xl font-black tracking-tighter uppercase sm:text-5xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Welcome back, {session.user?.name?.split(' ')[0]}</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${stat.bg}`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-2xl font-black">{loadingProducts || loadingOrders ? '—' : stat.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Products Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-black uppercase tracking-tight">Products</h2>
            <Link
              href="/merchant/add-product"
              className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-black uppercase tracking-widest text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Link>
          </div>
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            {loadingProducts ? (
              <div className="p-8 text-center text-muted-foreground animate-pulse text-sm">Loading products...</div>
            ) : products.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">No products found.</div>
            ) : (
              <div className="overflow-auto max-h-80">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-muted-foreground">Product</th>
                      <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-widest text-muted-foreground">Price</th>
                      <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-widest text-muted-foreground">Stock</th>
                      <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-widest text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(products as Product[]).map((p) => (
                      <tr key={p.id} className="border-b border-border/50 transition-colors hover:bg-muted/30">
                        <td className="px-4 py-3">
                          <p className="font-bold line-clamp-1">{p.name}</p>
                          {p.category && <p className="text-[10px] text-muted-foreground">{p.category}</p>}
                        </td>
                        <td className="px-4 py-3 text-right font-black">₹{Number(p.price).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right">
                          <span className={`text-xs font-black ${(p.stockQuantity ?? 0) < 5 ? 'text-destructive' : 'text-green-500'}`}>
                            {p.stockQuantity ?? 0}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          {deleteConfirm === p.id ? (
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => { deleteProduct.mutate(p.id); setDeleteConfirm(null); }}
                                className="text-[10px] font-black text-destructive hover:underline"
                              >Confirm</button>
                              <button onClick={() => setDeleteConfirm(null)} className="text-[10px] text-muted-foreground hover:underline">Cancel</button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-end gap-2">
                              <Link href={`/merchant/add-product?edit=${p.id}`} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                                <Pencil className="h-3.5 w-3.5" />
                              </Link>
                              <button
                                onClick={() => setDeleteConfirm(p.id)}
                                className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </motion.div>

        {/* Orders Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-black uppercase tracking-tight">Recent Orders</h2>
            <span className="text-xs font-bold text-muted-foreground">{orders.length} total</span>
          </div>
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            {loadingOrders ? (
              <div className="p-8 text-center text-muted-foreground animate-pulse text-sm">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">No orders found.</div>
            ) : (
              <div className="overflow-auto max-h-80">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-muted-foreground">Order</th>
                      <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-muted-foreground">Customer</th>
                      <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-widest text-muted-foreground">Amount</th>
                      <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(orders as Order[]).slice(0, 20).map((o) => (
                      <tr key={o.id} className="border-b border-border/50 transition-colors hover:bg-muted/30">
                        <td className="px-4 py-3 font-mono text-xs font-bold">
                          {o.orderNumber ?? `#${o.id}`}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-bold line-clamp-1">{o.customerName}</p>
                        </td>
                        <td className="px-4 py-3 text-right font-black">₹{Number(o.totalAmount).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right">
                          <select
                            value={o.status}
                            onChange={(e) => updateStatus.mutate({ id: o.id, status: e.target.value })}
                            className={`rounded-lg px-2 py-1 text-[10px] font-black uppercase tracking-wide cursor-pointer border-0 outline-none ${STATUS_COLORS[o.status] ?? ''}`}
                          >
                            {['PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED'].map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/20 p-5"
        >
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
              {lowStockProducts} product{lowStockProducts > 1 ? 's are' : ' is'} low on stock (&lt;5 units). Consider restocking soon.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
