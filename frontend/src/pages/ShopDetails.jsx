import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../lib/api';
import { MapPin, Clock, Phone, MessageSquare, Star, ArrowLeft, Package, Info } from 'lucide-react';
import { Button } from '../components/ui/Button';
import ProductCard from '../components/ProductCard';

const ShopDetails = () => {
  const { id } = useParams();
  const [shop, setShop] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShopData = async () => {
      try {
        const shopRes = await API.get(`/shops/${id}`);
        setShop(shopRes.data.data);

        const productsRes = await API.get(`/products?shop=${id}`);
        setProducts(productsRes.data.data);
      } catch (err) {
        console.error('Error fetching shop details', err);
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>;
  if (!shop) return <div className="min-h-screen flex items-center justify-center">Shop not found</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Shop Header */}
      <div className="relative h-[400px] bg-slate-900 overflow-hidden">
        {shop.images && shop.images.length > 0 ? (
          <img src={shop.images[0]} alt={shop.name} className="w-full h-full object-cover opacity-60" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 to-indigo-900 flex items-center justify-center">
             <Store className="w-32 h-32 text-white/10" />
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex-1">
              <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 font-bold mb-6 hover:translate-x-[-4px] transition-transform">
                <ArrowLeft className="w-5 h-5" />
                Back to Discovery
              </Link>
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                  {shop.category}
                </span>
                <div className="flex items-center gap-1.5 text-slate-900 font-bold bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  4.8 (120 Reviews)
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight uppercase leading-[0.9]">
                {shop.name}
              </h1>
              <div className="flex flex-wrap items-center gap-6 mt-6 text-slate-500 font-bold">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  {shop.address}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-500" />
                  {shop.openingHours}
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Button size="lg" className="rounded-2xl h-16 px-8 gap-3 shadow-xl shadow-indigo-100">
                <Phone className="w-5 h-5" />
                Call Now
              </Button>
              <Button size="lg" variant="secondary" className="rounded-2xl h-16 px-8 gap-3">
                <MessageSquare className="w-5 h-5 text-indigo-600" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Shop Info Side */}
          <div className="lg:col-span-1 space-y-12">
            <div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-3 mb-6">
                About The Shop
                <div className="h-1.5 w-1.5 bg-indigo-600 rounded-full" />
              </h2>
              <p className="text-slate-600 font-medium leading-relaxed text-lg">
                {shop.description || 'No description provided for this shop.'}
              </p>
            </div>

            <div className="bg-slate-50 rounded-[40px] p-8 border border-slate-100">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-wider mb-6 flex items-center gap-2">
                <Info className="w-5 h-5 text-indigo-600" />
                Shop Details
              </h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center py-4 border-b border-slate-200/50">
                  <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">Ownership</span>
                  <span className="text-slate-900 font-black uppercase text-sm">{shop.owner?.name}</span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-slate-200/50">
                  <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">Verification</span>
                  <span className="text-emerald-600 font-black uppercase text-[10px] bg-emerald-50 px-2 py-1 rounded-full">Verified Partner</span>
                </div>
                <div className="flex justify-between items-center py-4">
                  <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">Listing Since</span>
                  <span className="text-slate-900 font-black uppercase text-sm">March 2024</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Listing Side */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                AVAILABLE INVENTORY
                <span className="text-lg font-bold text-slate-300">({products.length})</span>
              </h2>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="font-bold">Latest</Button>
                <Button variant="ghost" size="sm" className="font-bold">Price: Low-High</Button>
              </div>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900">No products listed yet</h3>
                <p className="text-slate-500 mt-2 font-medium">Check back soon for new arrivals from this shop.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Store = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>
);

export default ShopDetails;
