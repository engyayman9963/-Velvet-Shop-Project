import { Heart } from "lucide-react";

export default function ProductCard({ product }: any) {
  return (
  <div className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-xl transition">
    
    {/* Image */}
    <div className="relative h-80 overflow-hidden">
      <img
        src={product.image}
        alt={product.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

    
      <button className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2.5 rounded-full shadow-md hover:bg-pink-50 transition">
        <Heart size={18} className="text-pink-500" />
      </button>

     
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-end">
        <p className="p-4 text-white text-sm font-medium">
          Add a touch of elegance to your look ✨
        </p>
      </div>
    </div>

    
    <div className="p-5">
      <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
        {product.title}
      </h3>

      <p className="text-sm text-pink-500 mt-1">
        {product.category}
      </p>

      <p className="mt-2 text-xl font-bold text-gray-900">
        {product.price} <span className="text-sm font-medium text-gray-500">EGP</span>
      </p>
    </div>

  </div>
);

}