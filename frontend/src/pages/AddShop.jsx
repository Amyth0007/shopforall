import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../lib/api';
import { uploadImageToCloudinary } from '../lib/upload';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Store, MapPin, Clock, Info, ArrowLeft, Upload, Scissors, Smartphone, Watch, Zap, Building, X } from 'lucide-react';

const AddShop = () => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState('Fashion');
  const [description, setDescription] = useState('');
  const [openingHours, setOpeningHours] = useState('9 AM - 9 PM');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [coordinates, setCoordinates] = useState([73.8567, 18.5204]); // [lng, lat] - Pune default
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const categories = [
    { name: 'Fashion', icon: Scissors, color: 'bg-pink-50 text-pink-600' },
    { name: 'Electronics', icon: Smartphone, color: 'bg-blue-50 text-blue-600' },
    { name: 'Watches', icon: Watch, color: 'bg-amber-50 text-amber-600' },
    { name: 'Gadgets', icon: Zap, color: 'bg-purple-50 text-purple-600' },
    { name: 'Other', icon: Store, color: 'bg-slate-50 text-slate-600' },
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let imageUrls = [];
      if (image) {
        const url = await uploadImageToCloudinary(image);
        imageUrls = [url];
      }

      await API.post('/shops', {
        name, 
        address, 
        city,
        category, 
        description, 
        openingHours, 
        coordinates,
        images: imageUrls
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create shop');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 transition-colors mb-8 group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>

        <div className="flex flex-col md:flex-row gap-12">
          <div className="flex-1">
            <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-[1] mb-6 uppercase">
              Set Up Your <br />
              <span className="text-indigo-600 italic">Storefront.</span>
            </h1>
            <p className="text-lg text-slate-500 font-medium leading-relaxed mb-10">
              Fill in the details below to make your shop discoverable by thousands of users in your neighborhood.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Shop Image</label>
                  <div className="relative group">
                    {imagePreview ? (
                      <div className="relative aspect-video rounded-3xl overflow-hidden border-2 border-indigo-600 shadow-2xl">
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                        <button 
                          type="button"
                          onClick={() => { setImage(null); setImagePreview(null); }}
                          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-2xl shadow-xl hover:bg-white transition-all text-red-500"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center aspect-video w-full rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 hover:bg-white hover:border-indigo-400 transition-all cursor-pointer group">
                        <div className="p-4 rounded-2xl bg-white shadow-sm mb-4 group-hover:scale-110 transition-transform">
                          <Upload className="w-8 h-8 text-indigo-600" />
                        </div>
                        <span className="text-sm font-black text-slate-800 uppercase tracking-widest">Click to upload shop photo</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                      </label>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Shop Name</label>
                  <Input 
                    placeholder="e.g. Trendy Collections" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                    className="h-14 text-lg font-bold placeholder:font-medium"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Category</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {categories.map((cat) => (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() => setCategory(cat.name)}
                        className={`flex flex-col items-center justify-center p-4 rounded-3xl border-2 transition-all gap-2 ${
                          category === cat.name 
                            ? 'border-indigo-600 bg-indigo-50/50 scale-[1.02]' 
                            : 'border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        <div className={`p-3 rounded-2xl ${cat.color}`}>
                          <cat.icon className="w-6 h-6" />
                        </div>
                        <span className={`text-xs font-black uppercase tracking-widest ${
                          category === cat.name ? 'text-indigo-600' : 'text-slate-500'
                        }`}>
                          {cat.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">City</label>
                    <div className="relative">
                      <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input 
                        placeholder="e.g. Pune" 
                        value={city} 
                        onChange={(e) => setCity(e.target.value)} 
                        required 
                        className="pl-12 font-bold"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Opening Hours</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input 
                        placeholder="9 AM - 9 PM" 
                        value={openingHours} 
                        onChange={(e) => setOpeningHours(e.target.value)} 
                        className="pl-12 font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Full Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-slate-400 w-5 h-5" />
                    <textarea 
                      className="w-full min-h-[100px] rounded-2xl border border-slate-200 bg-white px-4 py-4 pl-12 text-lg font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all placeholder:font-medium"
                      placeholder="Street name, landmark, pincode..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {error && <p className="text-red-500 font-bold bg-red-50 p-4 rounded-2xl border border-red-100">{error}</p>}

              <Button type="submit" size="lg" className="w-full h-16 rounded-2xl text-xl shadow-2xl shadow-indigo-100" disabled={loading}>
                {loading ? 'Creating store...' : 'Launch Your Shop'}
              </Button>
            </form>
          </div>

          <div className="hidden lg:block w-80">
            <div className="sticky top-24 bg-indigo-50 p-8 rounded-[40px] border border-indigo-100">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm shadow-indigo-200">
                <Info className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4 uppercase">Why sell on <br />ShopForAll?</h3>
              <ul className="space-y-6 text-slate-600 font-bold text-sm">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  Reach thousands of nearby local customers
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  Real-time inventory updates for your physical stock
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  Simple dashboard to track views and customer interest
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddShop;
