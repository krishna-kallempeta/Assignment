import React from "react";

export default function ProductCard({ product, onView, onAdd }) {
  return (
    <article className="bg-white rounded-2xl shadow p-4 flex flex-col">
      <img src={product.image} alt={product.title} className="h-44 w-full object-cover rounded-lg mb-3" />
      <div className="flex-1">
        <h2 className="text-lg font-semibold">{product.title}</h2>
        <p className="text-sm text-gray-600 mt-1">{product.short}</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div>
          <div className="text-xl font-bold">₹{product.price.toFixed(2)}</div>
          <div className="text-xs text-gray-500">{product.rating} ★ · {product.reviews} reviews</div>
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={onView} className="px-3 py-1 rounded-lg border text-sm">View</button>
          <button onClick={onAdd} className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-sm">Add</button>
        </div>
      </div>
    </article>
  );
}
