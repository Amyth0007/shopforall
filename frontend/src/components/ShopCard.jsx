import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock } from 'lucide-react';

const ShopCard = ({ shop }) => {
  return (
    <Link 
      to={`/shop/${shop._id}`}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-500 hover:-translate-y-1 block"
    >
      <div className="relative h-48 bg-slate-200">
        {shop.images && shop.images.length > 0 ? (
          <img 
            src={shop.images[0]} 
            alt={shop.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-sm bg-gradient-to-br from-indigo-50 to-slate-100">
            {shop.name}
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm border border-white/50 capitalize">
            {shop.category}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight truncate">
          {shop.name}
        </h3>
        
        <div className="flex items-center gap-1.5 mt-2 text-slate-500">
          <MapPin className="w-4 h-4 text-slate-400" />
          <span className="text-sm truncate font-medium">{shop.address}</span>
        </div>

        <div className="flex items-center justify-between mt-4 border-t border-slate-50 pt-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-bold text-emerald-600">Open Now</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold text-slate-700">4.8</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ShopCard;
