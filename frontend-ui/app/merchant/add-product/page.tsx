"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { PackagePlus, ArrowLeft, Image as ImageIcon, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function AddProductPage() {
  const { data: session } = useSession();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // RBAC Check
  const isMerchant = session?.roles?.includes("merchant");

  if (!session) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <AlertCircle className="h-12 w-12 text-muted-foreground" />
        <p className="text-lg font-bold">Please sign in to access this page.</p>
        <Link href="/login" className="text-primary hover:underline">Sign In</Link>
      </div>
    );
  }

  if (!isMerchant) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <h2 className="text-2xl font-black uppercase tracking-tighter">Access Denied</h2>
        <p className="text-muted-foreground">This page is only accessible to verified merchants.</p>
        <Link href="/" className="mt-4 rounded-xl bg-primary px-6 py-2 text-sm font-bold text-primary-foreground">Return Home</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/proxy/api/product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
        }),
      });

      if (response.ok) {
        alert("Product Added Successfully!");
        router.push("/products");
      } else {
        const errData = await response.text();
        throw new Error(errData || "Failed to add product");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/" className="mb-8 flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div className="mb-12">
        <div className="flex items-center gap-4 mb-2">
           <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <PackagePlus className="h-6 w-6" />
           </div>
           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Merchant Portal</span>
        </div>
        <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl uppercase">List New Product</h1>
        <p className="mt-2 text-muted-foreground">Fill in the details below to add a new product to the collection.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-8 space-y-8">
          <div className="rounded-3xl border border-border bg-card p-8 premium-shadow">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Product Name</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Premium Wireless Headphones"
                  className="w-full rounded-2xl border border-border bg-muted/50 p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Description</label>
                <textarea
                  required
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the key features and benefits..."
                  className="w-full rounded-2xl border border-border bg-muted/50 p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Price (₹)</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="2999.00"
                    className="w-full rounded-2xl border border-border bg-muted/50 p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Category</label>
                  <select className="w-full rounded-2xl border border-border bg-muted/50 p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer">
                    <option>Electronics</option>
                    <option>Fashion</option>
                    <option>Home & Garden</option>
                    <option>Sports</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Assets & Action */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 premium-shadow">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4 block">Product Image</label>
            <div className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-border transition-all hover:border-primary/50 hover:bg-muted/50">
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted-foreground transition-colors group-hover:text-primary">
                <ImageIcon className="h-10 w-10 stroke-1" />
                <span className="text-center text-[10px] font-bold uppercase tracking-widest">Upload Media</span>
              </div>
            </div>
            <p className="mt-4 text-[10px] font-medium text-muted-foreground italic text-center">
              * Support JPEG, PNG (max 5MB)
            </p>
          </div>

          <div className="rounded-3xl bg-foreground p-8 text-background premium-shadow">
            <div className="mb-6 flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Verify & Publish</span>
            </div>
            <p className="mb-8 text-xs font-medium leading-relaxed opacity-70">
              By listing this product, you agree to our Merchant Terms of Service and quality guidelines.
            </p>
            
            {error && (
              <div className="mb-6 rounded-xl bg-destructive/10 p-4 text-[10px] font-bold text-destructive flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary py-4 text-sm font-black uppercase tracking-widest text-primary-foreground shadow-2xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? "Adding..." : "Add Product"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
