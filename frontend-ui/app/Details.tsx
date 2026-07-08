"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/app/types/product";

export default function ProductDetails({
  params,
}: {
  params: { id: string };
}) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3000/api/proxy/api/product/details/${params.id}`)
      .then((res) => res.json())
      .then((data: Product) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  if (loading) return <p className="p-6">Loading product...</p>;

  if (!product) return <p className="p-6">Product not found</p>;

  return (
    <div className="grid grid-cols-1 gap-10 p-6 md:grid-cols-2">
      <div className="flex h-80 items-center justify-center rounded-lg bg-gray-100">
        <span className="text-gray-400">Image</span>
      </div>

      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-3 text-gray-600">{product.description}</p>
        <p className="mt-4 text-2xl font-bold text-green-600">
          Rs. {product.price}
        </p>

        <button className="mt-6 rounded-lg bg-yellow-400 px-6 py-3 font-semibold hover:bg-yellow-500">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
