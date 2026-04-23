import React, { useState, useEffect, useCallback } from 'react';
import API from '../lib/api';
import { useGeolocation } from '../hooks/useGeolocation';
import ShopCard from '../components/ShopCard';
import ProductCard from '../components/ProductCard';
import { Search, MapPin, SlidersHorizontal, Package, Store, Grid, List, Sparkles, Building, Map as MapIcon } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GoogleMap, useJsApiLoader, MarkerF } from '@react-google-maps/api';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '24px'
};

const ExplorePage = () => {
  const { location } = useGeolocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [city, setCity] = useState('');
  const [activeTab, setActiveTab] = useState('products'); // 'products' or 'shops'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'
  const [results, setResults] = useState({ products: [], shops: [] });
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('');

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  });

  const fetchResults = useCallback(async (query = '', filterCity = '', filterCat = '') => {
    setLoading(true);
    try {
      const response = await API.get('/search', {
        params: {
          q: query || 'all',
          city: filterCity,
          category: filterCat,
          lat: location.lat,
          lng: location.lng,
          distance: 10
        }
      });
      setResults(response.data.data);
    } catch (err) {
      console.error('Search failed', err);
    } finally {
      setLoading(false);
    }
  }, [location]);

  useEffect(() => {
    fetchResults(searchTerm, city, category);
  }, [location, city, category, fetchResults, searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchResults(searchTerm, city, category);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Search Header */}
        <div className="mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4 md:mb-6">
            <Sparkles className="w-4 h-4" />
            Discover Hyperlocal
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-[0.9] uppercase mb-8 md:mb-10">
            Find Anything <br />
            <span className="text-indigo-600 italic">Nearby.</span>
          </h1>

          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-[2] relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                <Input 
                  className="h-14 md:h-16 pl-14 text-lg md:text-xl font-bold rounded-3xl border-slate-100 shadow-xl shadow-slate-200/50" 
                  placeholder="Search products or shops..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex-1 relative">
                <Building className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                <Input 
                  className="h-14 md:h-16 pl-14 text-lg md:text-xl font-bold rounded-3xl border-slate-100 shadow-xl shadow-slate-200/50" 
                  placeholder="City (e.g. Pune)" 
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <Button type="submit" size="lg" className="h-14 md:h-16 px-12 rounded-3xl text-xl shadow-xl shadow-indigo-200">
                Search
              </Button>
            </div>
          </form>
        </div>

        {/* Filters & Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 md:mb-12">
          <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm w-fit">
            <button 
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl text-xs md:sm font-black uppercase tracking-widest transition-all ${
                activeTab === 'products' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Package className="w-4 h-4" />
              Products
            </button>
            <button 
              onClick={() => setActiveTab('shops')}
              className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl text-xs md:sm font-black uppercase tracking-widest transition-all ${
                activeTab === 'shops' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Store className="w-4 h-4" />
              Shops
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex bg-slate-200/50 p-1 rounded-xl">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'map' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >
                <MapIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-[200px] md:max-w-none">
              {['All', 'Fashion', 'Electronics', 'Watches'].map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setCategory(cat === 'All' ? '' : cat)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all whitespace-nowrap ${
                    (category === cat || (cat === 'All' && !category))
                      ? 'bg-white border-indigo-600 text-indigo-600 shadow-sm'
                      : 'bg-transparent border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visibility based on View Mode */}
        {viewMode === 'map' && isLoaded ? (
          <div className="h-[600px] w-full relative mb-12 shadow-2xl shadow-indigo-100/50 rounded-[40px] overflow-hidden border-8 border-white">
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={location}
              zoom={13}
              options={{
                styles: mapStyles,
                disableDefaultUI: true,
              }}
            >
              {results.shops.map(shop => (
                <MarkerF 
                  key={shop._id} 
                  position={{ lat: shop.location.coordinates[1], lng: shop.location.coordinates[0] }}
                  onClick={() => {
                    // Could show info window
                  }}
                />
              ))}
              <MarkerF 
                position={location} 
                icon="https://maps.google.com/mapfiles/ms/icons/blue-dot.png" 
              />
            </GoogleMap>
          </div>
        ) : (
          <div>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <div key={n} className="h-80 bg-white rounded-[40px] animate-pulse border border-slate-100" />)}
              </div>
            ) : (
              <div>
                {activeTab === 'products' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {results.products.length > 0 ? (
                      results.products.map(product => <ProductCard key={product._id} product={product} />)
                    ) : (
                      <div className="col-span-full py-32 text-center">
                        <Package className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                        <h3 className="text-2xl font-black text-slate-900 uppercase">No products found</h3>
                        <p className="text-slate-500 font-medium mt-1 uppercase tracking-widest">Try a different search term or category</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {results.shops.length > 0 ? (
                      results.shops.map(shop => <ShopCard key={shop._id} shop={shop} />)
                    ) : (
                      <div className="col-span-full py-32 text-center">
                        <Store className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                        <h3 className="text-2xl font-black text-slate-900 uppercase">No shops found</h3>
                        <p className="text-slate-500 font-medium mt-1 uppercase tracking-widest">Try adjusting your location or search query</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const mapStyles = [
  {
    "featureType": "all",
    "elementType": "geometry.fill",
    "stylers": [{ "weight": "2.00" }]
  },
  {
    "featureType": "all",
    "elementType": "geometry.stroke",
    "stylers": [{ "color": "#9c9c9c" }]
  },
  {
    "featureType": "all",
    "elementType": "labels.text",
    "stylers": [{ "visibility": "on" }]
  },
  {
    "featureType": "landscape",
    "elementType": "all",
    "stylers": [{ "color": "#f2f2f2" }]
  },
  {
    "featureType": "landscape",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#ffffff" }]
  },
  {
    "featureType": "landscape.man_made",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#ffffff" }]
  },
  {
    "featureType": "poi",
    "elementType": "all",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "featureType": "road",
    "elementType": "all",
    "stylers": [{ "saturation": -100 }, { "lightness": 45 }]
  },
  {
    "featureType": "road",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#eeeeee" }]
  },
  {
    "featureType": "road",
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#7b7b7b" }]
  },
  {
    "featureType": "road",
    "elementType": "labels.text.stroke",
    "stylers": [{ "color": "#ffffff" }]
  },
  {
    "featureType": "road.highway",
    "elementType": "all",
    "stylers": [{ "visibility": "simplified" }]
  },
  {
    "featureType": "road.arterial",
    "elementType": "labels.icon",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "featureType": "transit",
    "elementType": "all",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "featureType": "water",
    "elementType": "all",
    "stylers": [{ "color": "#46bcec" }, { "visibility": "on" }]
  },
  {
    "featureType": "water",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#c8d7d4" }]
  },
  {
    "featureType": "water",
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#070707" }]
  },
  {
    "featureType": "water",
    "elementType": "labels.text.stroke",
    "stylers": [{ "color": "#ffffff" }]
  }
];

export default ExplorePage;
