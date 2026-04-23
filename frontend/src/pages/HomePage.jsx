import React, { useEffect, useState } from 'react';
import { useShopStore } from '../store/useShopStore';
import { useProductStore } from '../store/useProductStore';
import { useGeolocation } from '../hooks/useGeolocation';
import ShopCard from '../components/ShopCard';
import ProductCard from '../components/ProductCard';
import { Search, MapPin, SlidersHorizontal, ArrowRight, Sparkles, Navigation, Package } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const { location, loading: geoLoading } = useGeolocation();
  const { nearbyShops, fetchNearbyShops, fetchShops, shops, loading: shopsLoading } = useShopStore();
  const { trendingProducts, fetchTrendingProducts, loading: productsLoading } = useProductStore();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrendingProducts();
    // Fetch all shops initially
    fetchShops();
  }, [fetchTrendingProducts, fetchShops]);

  useEffect(() => {
    if (location.lat && location.lng) {
      fetchNearbyShops(location.lat, location.lng);
    }
  }, [location, fetchNearbyShops]);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/explore?q=${searchTerm}`);
  };

  const displayedShops = nearbyShops.length > 0 ? nearbyShops : shops;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-3xl opacity-50 -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-sky-50 rounded-full blur-3xl opacity-50 -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-bold mb-8 animate-bounce">
            <Sparkles className="w-4 h-4" />
            <span>Hyperlocal Discovery is Here</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight leading-[0.9] mb-8">
            DISCOVER <br />
            <span className="text-indigo-600 italic">OFFLINE</span> SHOPS.
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            Stop wandering shop-to-shop. Find anything you need in shops nearby with real-time stock updates.
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto bg-white/70 backdrop-blur-2xl p-2 rounded-3xl shadow-2xl shadow-indigo-200/50 border border-white flex flex-col md:flex-row gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input 
                className="border-none shadow-none focus-visible:ring-0 h-14 pl-12 text-lg"
                placeholder="Search products, brands, or shops..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-px h-8 bg-slate-200 self-center hidden md:block" />
            <div className="flex items-center px-4 gap-2 text-slate-600 font-bold min-w-[150px]">
              <MapPin className="w-5 h-5 text-indigo-600" />
              <span className="truncate max-w-[100px]">{location.lat ? 'Detected' : 'Searching...'}</span>
            </div>
            <Button type="submit" size="lg" className="h-14 md:px-10 rounded-2xl">
              Search
            </Button>
          </form>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/50 overflow-x-auto whitespace-nowrap no-scrollbar px-4">
        <div className="max-w-7xl mx-auto flex gap-4">
          {['Electronics', 'Fashion', 'Watches', 'Gadgets', 'Groceries', 'Beauty'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => navigate(`/explore?category=${cat}`)}
              className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Nearby Shops */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              {location.lat ? 'SHOPS NEARBY' : 'EXPLORE SHOPS'}
              <div className="h-1.5 w-1.5 bg-indigo-600 rounded-full" />
            </h2>
            <p className="text-slate-500 font-medium mt-1">
              {location.lat ? 'Handpicked local stores within 5km from you' : 'Discover top stores in your area'}
            </p>
          </div>
          <Button variant="ghost" className="font-bold gap-2 group" onClick={() => navigate('/explore')}>
            See all shops
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {shopsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 bg-slate-100 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : displayedShops.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedShops.map((shop) => (
              <ShopCard key={shop._id} shop={shop} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
            <MapPin className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No shops found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search radius or location permissions</p>
          </div>
        )}
      </section>

      {/* Trending Products */}
      <section className="pb-32 max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              TRENDING PRODUCTS
              <div className="h-1.5 w-1.5 bg-indigo-600 rounded-full" />
            </h2>
            <p className="text-slate-500 font-medium mt-1">What users are discovering in your neighborhood</p>
          </div>
          <Button variant="ghost" className="font-bold gap-2 group" onClick={() => navigate('/explore')}>
            Explore products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {productsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-96 bg-slate-100 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : trendingProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-[40px]">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900">No trending products yet</h3>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
