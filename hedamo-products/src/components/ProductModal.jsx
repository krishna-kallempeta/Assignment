import React from "react";

export default function ProductModal({ product, onClose, onAdd }) {
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-3xl w-full p-6 z-50">
        <div className="flex gap-4">
          <img src={product.image} alt={product.title} className="w-40 h-32 object-cover rounded" />
          <div>
            <h3 className="text-xl font-bold">{product.title}</h3>
            <div className="text-sm text-gray-500">{product.category} · {product.rating} ★ · {product.reviews} reviews</div>
            <p className="mt-3 text-gray-700">{product.desc}</p>
            <div className="mt-4 flex items-center gap-4">
              <div className="text-2xl font-bold">₹{product.price.toFixed(2)}</div>
              <button onClick={onAdd} className="px-3 py-1 rounded bg-indigo-600 text-white">Add to cart</button>
              <button onClick={onClose} className="px-3 py-1 rounded border">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
