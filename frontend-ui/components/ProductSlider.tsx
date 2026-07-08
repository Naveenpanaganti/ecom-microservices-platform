'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, Package, Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/app/store/cartStore';
import type { Product } from '@/app/types/product';
import { toast } from 'sonner';

interface ProductSliderProps {
  products: Product[];
  title?: string;
}

export default function ProductSlider({ products, title }: ProductSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const addToCart = useCartStore((s) => s.addToCart);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    scrollRef.current.scrollTo({
      left: dir === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8,
      behavior: 'smooth',
    });
  };

  if (!products.length) return null;

  return (
    <div className="relative">
      {/* Scroll buttons */}
      <button
        onClick={() => scroll('left')}
        className="absolute -left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-lg transition hover:bg-muted active:scale-90"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => scroll('right')}
        className="absolute -right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-lg transition hover:bg-muted active:scale-90"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide scroll-smooth px-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product) => (
          <div
            key={product.id ?? product.name}
            onClick={() => router.push(`/products/${product.id}`)}
            className="group min-w-[260px] cursor-pointer overflow-hidden rounded-[1.5rem] border border-border bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            {/* Image */}
            <div className="relative h-52 overflow-hidden bg-muted">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Package className="h-14 w-14 text-muted-foreground/20" />
                </div>
              )}
              <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-black shadow">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                4.8
              </div>
            </div>

            {/* Info */}
            <div className="p-5">
              {product.category && (
                <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-primary">
                  {product.category}
                </p>
              )}
              <h3 className="line-clamp-1 font-black text-sm group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                {product.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-base font-black">₹{Number(product.price).toLocaleString()}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl, category: product.category });
                    toast.success(`${product.name} added!`);
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  <ShoppingBag className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
