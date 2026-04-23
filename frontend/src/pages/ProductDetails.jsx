import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../lib/api';
import { ArrowLeft, ShoppingBag, Store, MapPin, Info, Tag, Eye, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        setProduct(response.data.data);
      } catch (err) {
        console.error('Error fetching product', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found</div>;

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 transition-colors mb-8 group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Section */}
            <div className="p-8 lg:p-12 bg-slate-100/50 flex items-center justify-center min-h-[500px]">
              {product.images && product.images.length > 0 ? (
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full max-h-[600px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700" 
                />
              ) : (
                <Tag className="w-32 h-32 text-slate-200" />
              )}
            </div>

            {/* Content Section */}
            <div className="p-8 lg:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 text-slate-500 font-bold">
                  <Eye className="w-4 h-4" />
                  {product.views} Views
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[0.9] uppercase mb-4">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-4 mb-10">
                <span className="text-4xl font-black text-indigo-600 tracking-tighter">₹{product.price}</span>
                <span className="text-slate-400 font-bold line-through">₹{Math.round(product.price * 1.2)}</span>
              </div>

              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  <span className={`font-black uppercase text-xs tracking-widest ${product.stock > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
                  </span>
                </div>
                <p className="text-slate-600 font-medium leading-relaxed text-lg italic">
                  {product.description || 'Elevate your lifestyle with this premium selection. Handpicked for quality and style.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="flex-1 h-16 rounded-2xl text-xl shadow-2xl shadow-indigo-100 gap-3">
                  <ShoppingBag className="w-6 h-6" />
                  I'm Interested
                </Button>
                <Link to={`/shop/${product.shop?._id}`} className="flex-1">
                  <Button variant="secondary" size="lg" className="w-full h-16 rounded-2xl text-lg font-bold">
                    Visit Shop
                  </Button>
                </Link>
              </div>

              <Link to={`/shop/${product.shop?._id}`} className="group flex items-center gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-slate-200 transition-all">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <Store className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">Available At</p>
                  <p className="text-lg font-black text-slate-900 leading-none group-hover:text-indigo-600 transition-colors uppercase truncate">
                    {product.shop?.name}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1 text-slate-500 text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    {product.shop?.address}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
