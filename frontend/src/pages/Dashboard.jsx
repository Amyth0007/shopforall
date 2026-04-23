import React, { useState, useEffect } from 'react';
import API from '../lib/api';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Store, MapPin, Clock, Info, Plus, BarChart3, Package, Settings, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuthStore();
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyShops = async () => {
      try {
        const response = await API.get(`/shops?owner=${user._id}`);
        setShops(response.data.data);
      } catch (err) {
        console.error('Failed to fetch shops', err);
      } finally {
        setLoading(false);
      }
    };

    if (user?._id) fetchMyShops();
  }, [user?._id]);

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">SHOP OWNER DASHBOARD</h1>
            <p className="text-slate-500 font-medium mt-1">Manage your storefronts and optimize your inventory.</p>
          </div>
          <Link to="/add-shop">
            <Button size="lg" className="rounded-2xl gap-2 h-14 px-8 shadow-xl shadow-indigo-100">
              <Plus className="w-5 h-5" />
              Add New Shop
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Views', value: '4.2k', icon: BarChart3, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Product Interest', value: '128', icon: Sparkles, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Active Shops', value: shops.length, icon: Store, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Total Products', value: '34', icon: Package, color: 'text-sky-600', bg: 'bg-sky-50' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
              <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black text-slate-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Shops List */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            YOUR SHOPS
            <div className="h-1 w-1 bg-slate-300 rounded-full" />
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[1, 2].map(n => <div key={n} className="h-64 bg-slate-100 rounded-3xl animate-pulse" />)}
            </div>
          ) : shops.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {shops.map((shop) => (
                <div key={shop._id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-500">
                  <div className="flex items-start justify-between gap-6 mb-6">
                    <div className="flex-1">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full mb-3 inline-block">
                        {shop.category}
                      </span>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none truncate uppercase">{shop.name}</h3>
                      <div className="flex items-center gap-2 mt-2 text-slate-500 font-medium">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm truncate">{shop.address}</span>
                      </div>
                    </div>
                    <div className="w-20 h-20 bg-slate-100 rounded-2xl flex-shrink-0" />
                  </div>

                  <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-50">
                    <Link to={`/add-product/${shop._id}`} className="flex-1">
                      <Button variant="primary" className="w-full rounded-2xl font-black gap-2">
                        <Plus className="w-4 h-4" />
                        Add Product
                      </Button>
                    </Link>
                    <Link to={`/shop-management/${shop._id}`} className="flex-1">
                      <Button variant="secondary" className="w-full rounded-2xl font-bold gap-2">
                        <Package className="w-4 h-4" />
                        Manage
                      </Button>
                    </Link>
                    <Link to={`/edit-shop/${shop._id}`}>
                      <Button variant="ghost" className="w-12 h-12 p-0 rounded-2xl">
                        <Settings className="w-5 h-5" />
                      </Button>
                    </Link>
                    <Link to={`/shop/${shop._id}`}>
                      <Button variant="ghost" className="w-12 h-12 p-0 rounded-2xl text-indigo-600">
                        <ExternalLink className="w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-[40px] border border-slate-100 shadow-sm">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Store className="w-10 h-10 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">No stores found</h3>
              <p className="text-slate-500 mt-2 max-w-sm mx-auto font-medium">Set up your first storefront to start reaching customers in your neighborhood.</p>
              <Link to="/add-shop" className="inline-block mt-8">
                <Button size="lg" className="rounded-2xl h-14 px-10">Get Started Now</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Sparkles = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
);

export default Dashboard;
