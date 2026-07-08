'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useCartStore } from '@/app/store/cartStore';
import { usePlaceOrder } from '@/lib/hooks/useOrders';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ChevronLeft, CreditCard, Truck, ShieldCheck, ArrowRight, Package, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const shippingSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  phoneNumber: z.string().min(10, 'Enter a valid phone number').max(15),
  address: z.string().min(5, 'Enter a valid address'),
  city: z.string().min(2, 'City is required'),
  postalCode: z.string().min(4, 'Enter a valid postal code'),
});

type ShippingForm = z.infer<typeof shippingSchema>;

export default function CheckoutPage() {
  const { data: session } = useSession();
  const { items, clearCart } = useCartStore();
  const router = useRouter();
  const placeOrder = usePlaceOrder();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ShippingForm>({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      customerName: session?.user?.name || '',
    },
  });

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  const onSubmit = async (data: ShippingForm) => {
    if (!session) {
      router.push('/login');
      return;
    }
    placeOrder.mutate({
      customerName: data.customerName,
      customerEmail: session.user?.email || '',
      phoneNumber: data.phoneNumber,
      shippingAddress: `${data.address}, ${data.city} - ${data.postalCode}`,
      totalAmount: total,
      items: items.map((i) => ({ name: i.name, price: i.price, quantity: i.quantity })),
    }, {
      onSuccess: () => clearCart(),
    });
  };

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
        <Package className="h-16 w-16 text-muted-foreground/20" />
        <h2 className="text-2xl font-black">Your bag is empty</h2>
        <Link href="/products" className="text-primary hover:underline font-bold">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
        <AlertCircle className="h-16 w-16 text-amber-500" />
        <h2 className="text-2xl font-black">Sign in to checkout</h2>
        <p className="text-muted-foreground">You need to be signed in to place an order.</p>
        <Link
          href="/login"
          className="rounded-2xl bg-foreground px-8 py-4 text-sm font-black uppercase tracking-widest text-background hover:bg-primary"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <Link href="/cart" className="mb-4 flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
          <ChevronLeft className="h-4 w-4" />
          Back to Bag
        </Link>
        <h1 className="text-5xl font-black tracking-tighter uppercase">Checkout</h1>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* LEFT */}
          <div className="lg:col-span-8 space-y-8">
            {/* Shipping */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-border bg-card p-8"
            >
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Truck className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-black tracking-tight uppercase">Shipping Information</h2>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {[
                  { id: 'customerName', label: 'Full Name', placeholder: 'John Doe', colSpan: false },
                  { id: 'phoneNumber', label: 'Phone Number', placeholder: '+91 98765 43210', colSpan: false },
                  { id: 'address', label: 'Street Address', placeholder: 'Street address, apt, etc.', colSpan: true },
                  { id: 'city', label: 'City', placeholder: 'Mumbai', colSpan: false },
                  { id: 'postalCode', label: 'Postal Code', placeholder: '400001', colSpan: false },
                ].map((field) => (
                  <div key={field.id} className={`space-y-1.5 ${field.colSpan ? 'sm:col-span-2' : ''}`}>
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      {field.label}
                    </label>
                    <input
                      {...register(field.id as keyof ShippingForm)}
                      placeholder={field.placeholder}
                      className={`w-full rounded-xl border bg-muted/50 p-3 text-sm font-medium outline-none transition-all focus:bg-background focus:ring-2 focus:ring-primary/20 ${
                        errors[field.id as keyof ShippingForm] ? 'border-destructive' : 'border-border'
                      }`}
                    />
                    {errors[field.id as keyof ShippingForm] && (
                      <p className="text-[10px] font-bold text-destructive">
                        {errors[field.id as keyof ShippingForm]?.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Payment */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl border border-border bg-card p-8"
            >
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <CreditCard className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-black tracking-tight uppercase">Payment Method</h2>
              </div>
              <div className="rounded-2xl border-2 border-primary bg-primary/5 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-6 w-6 text-primary" />
                    <div>
                      <p className="text-sm font-black">Online Payment</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Cards, UPI, Netbanking</p>
                    </div>
                  </div>
                  <div className="h-5 w-5 rounded-full bg-primary" />
                </div>
              </div>
            </motion.section>
          </div>

          {/* RIGHT - Summary */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-32 space-y-4"
            >
              <div className="rounded-3xl border border-border bg-card p-8">
                <h2 className="text-xl font-black uppercase tracking-tight">Order ({items.length})</h2>
                <div className="mt-6 max-h-64 overflow-auto space-y-4 pr-2">
                  {items.map((item) => (
                    <div key={item.name} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 shrink-0 rounded-xl bg-muted flex items-center justify-center">
                          <Package className="h-5 w-5 text-muted-foreground/40" />
                        </div>
                        <div>
                          <p className="text-xs font-black line-clamp-1">{item.name}</p>
                          <p className="text-[10px] font-bold text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="text-xs font-black shrink-0">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="text-foreground font-bold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'text-green-500 font-bold' : 'text-foreground font-bold'}>
                      {shipping === 0 ? 'FREE' : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-xl font-black pt-4 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">₹{total.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={placeOrder.isPending}
                  className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-foreground py-5 text-sm font-black uppercase tracking-widest text-background transition-all hover:bg-primary hover:text-primary-foreground active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {placeOrder.isPending ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      Place Order
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <div className="mt-4 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                  <p className="text-[10px] font-bold text-muted-foreground">
                    Secure end-to-end encrypted checkout.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </form>
    </div>
  );
}
