"use client";

import { useRouter } from "next/navigation";
import { useCartStore } from "@/app/store/cartStore";
import type { Product } from "@/app/types/product";
import { ShoppingCart, Eye, Star } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="group relative flex flex-col rounded-3xl border border-border bg-card p-2 transition-all duration-500 hover:premium-shadow-hover">
      {/* Image Container */}
      <div 
        onClick={() => router.push(`/products/${product.id}`)}
        className="relative aspect-square overflow-hidden rounded-2xl bg-muted transition-all duration-500 cursor-pointer"
      >
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50 transition-transform duration-700 group-hover:scale-110">
           <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground/30">Premium Product</span>
        </div>

        {/* Floating Badges */}
        <div className="absolute left-3 top-3">
           <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-black uppercase tracking-widest text-accent-foreground shadow-lg">New</span>
        </div>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-background/20 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
           <button 
             onClick={(e) => { e.stopPropagation(); addToCart({ name: product.name, price: product.price }); }}
             className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-110 active:scale-95"
           >
             <ShoppingCart className="h-5 w-5" />
           </button>
           <button 
             onClick={() => router.push(`/products/${product.id}`)}
             className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-foreground shadow-xl transition-transform hover:scale-110 active:scale-95"
           >
             <Eye className="h-5 w-5" />
           </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
             <Star className="h-3 w-3 fill-accent text-accent" />
             <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">4.9 (120 reviews)</span>
          </div>
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">In Stock</span>
        </div>

        <h3 
          onClick={() => router.push(`/products/${product.id}`)}
          className="cursor-pointer text-lg font-black tracking-tight text-foreground line-clamp-1 group-hover:text-primary transition-colors"
        >
          {product.name}
        </h3>
        
        <p className="mt-1 line-clamp-2 text-xs font-medium leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Price</span>
              <span className="text-xl font-black text-foreground">₹{product.price.toLocaleString()}</span>
            </div>
            
            <button
              onClick={() => addToCart({ name: product.name, price: product.price })}
              className="rounded-xl bg-foreground px-4 py-2 text-xs font-bold text-background transition-all hover:bg-primary hover:text-primary-foreground active:scale-95"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

