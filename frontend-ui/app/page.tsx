"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/app/types/product";
import Carousel from "@/components/Carousel";
import ProductSlider from "@/components/ProductSlider";
import Testimonials from "@/components/Testimonials";
import BusinessCard from "@/components/BusinessCard";
import { ArrowRight, Zap, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/api/proxy/api/product")
      .then((res) => res.json())
      .then((data: Product[] | { data?: Product[] }) => {
        const productList = Array.isArray(data) ? data : data.data ?? [];
        setProducts(productList);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen">
      {/* 1. Hero Carousel */}
      <Carousel />

      {/* 2. Features/Benefits */}
      <div className="border-b border-border bg-card/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                 <Truck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">Free Shipping</h3>
                <p className="text-xs font-bold text-muted-foreground">On all orders over ₹999</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                 <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">Secure Payment</h3>
                <p className="text-xs font-bold text-muted-foreground">100% secure payment methods</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                 <Zap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">Fast Delivery</h3>
                <p className="text-xs font-bold text-muted-foreground">Get your items in 24-48 hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Product Sections */}
      <div className="space-y-24 py-24">
        {isLoading ? (
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
               {[...Array(4)].map((_, i) => (
                 <div key={i} className="h-96 w-full animate-pulse rounded-3xl bg-muted" />
               ))}
            </div>
          </div>
        ) : (
          <>
            <div className="relative">
               <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-8 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Must Haves</span>
                      <h2 className="text-4xl font-black tracking-tighter sm:text-5xl">TRENDING NOW</h2>
                    </div>
                    <Link href="/products" className="group flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-primary transition-colors">
                      View All
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
               </div>
               <ProductSlider products={products.slice(0, 8)} />
            </div>

            <div className="relative">
               <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-8 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Fresh Picks</span>
                      <h2 className="text-4xl font-black tracking-tighter sm:text-5xl">NEW ARRIVALS</h2>
                    </div>
                    <Link href="/products" className="group flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-primary transition-colors">
                      Explore
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
               </div>
               <ProductSlider products={products.slice(8, 16)} />
            </div>
          </>
        )}
      </div>

      {/* 4. Promotional Banner */}
      <div className="mx-auto max-w-7xl px-4 pb-24">
         <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground p-12 sm:p-24">
            <div className="relative z-10 max-w-2xl text-background">
               <h2 className="text-5xl font-black leading-none tracking-tighter sm:text-7xl">JOIN THE CREW.</h2>
               <p className="mt-6 text-lg font-bold opacity-70">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
               <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1 rounded-2xl bg-white/10 px-6 py-4 text-sm font-bold backdrop-blur-md outline-none ring-1 ring-white/20 focus:ring-primary" 
                  />
                  <button className="rounded-2xl bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-black transition-transform hover:scale-105 active:scale-95">
                    Subscribe
                  </button>
               </div>
            </div>
            {/* Abstract Background Element */}
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
         </div>
      </div>

      {/* 5. Testimonials */}
      <Testimonials />

      {/* 6. Business CTA */}
      <BusinessCard />
    </main>
  );
}

