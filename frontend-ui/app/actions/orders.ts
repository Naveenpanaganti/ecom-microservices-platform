"use server"

import { revalidatePath } from "next/cache";

export async function placeOrder(formData: FormData) {
  const productId = formData.get("productId");
  
  // Call your internal BFF Proxy (route.ts) logic here
  const res = await fetch("http://localhost:9000/api/order", {
    method: "POST",
    body: JSON.stringify({ productId, quantity: 1 }),
    headers: { "Content-Type": "application/json" }
  });

  if (!res.ok) throw new Error("Order failed");

  revalidatePath("/orders"); // Instantly updates the orders page cache
}