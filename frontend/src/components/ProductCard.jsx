import React from 'react';
import { ShoppingBag, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-500 hover:-translate-y-1">
      <div className="relative h-56 bg-slate-100">
        {product.images && product.images.length > 0 ? (
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-sm bg-gradient-to-br from-indigo-50 to-slate-100">
            {product.name}
          </div>
        )}
        <div className="absolute top-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button className="bg-white p-2.5 rounded-full shadow-lg hover:bg-indigo-600 hover:text-white transition-colors group/btn">
            <ShoppingBag className="w-5 h-5 transition-transform group-hover/btn:scale-110" />
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{product.category}</span>
            <h3 className="text-lg font-bold text-slate-900 mt-1 truncate group-hover:text-indigo-600 transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="text-right">
            <span className="text-xl font-black text-slate-900 tracking-tight">₹{product.price}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-5 pt-5 border-t border-slate-50">
          <div className="flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">{product.views} views</span>
          </div>
          <div className="flex-1" />
          <div className={`text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full ${
            product.stock > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
          }`}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
