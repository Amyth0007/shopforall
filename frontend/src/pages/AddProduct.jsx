import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../lib/api';
import { uploadImageToCloudinary } from '../lib/upload';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Package, Tag, IndianRupee, Info, ArrowLeft, Layers, Box, Upload, X } from 'lucide-react';

const AddProduct = () => {
  const { shopId } = useParams();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Fashion');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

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

      await API.post('/products', {
        name, 
        shopId, 
        price: Number(price), 
        description, 
        category, 
        stock: Number(stock),
        images: imageUrls
      });
      navigate(`/shop/${shopId}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to add product');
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
              Add New <br />
              <span className="text-indigo-600 italic">Inventory.</span>
            </h1>
            <p className="text-lg text-slate-500 font-medium leading-relaxed mb-10">
              List your available products so customers nearby can find them.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Product Image</label>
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
                        <span className="text-sm font-black text-slate-800 uppercase tracking-widest">Click to upload image</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                      </label>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Product Name</label>
                  <div className="relative">
                    <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <Input 
                      placeholder="e.g. Vintage Leather Watch" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required 
                      className="h-14 pl-12 text-lg font-bold placeholder:font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Price (₹)</label>
                    <div className="relative">
                      <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input 
                        type="number"
                        placeholder="0.00" 
                        value={price} 
                        onChange={(e) => setPrice(e.target.value)} 
                        className="pl-12 font-bold"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Stock Quantity</label>
                    <div className="relative">
                      <Box className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input 
                        type="number"
                        placeholder="e.g. 10" 
                        value={stock} 
                        onChange={(e) => setStock(e.target.value)} 
                        className="pl-12 font-bold"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Category</label>
                  <div className="relative">
                    <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <select 
                      className="w-full h-14 pl-12 rounded-xl border border-slate-200 bg-white px-4 py-2 text-lg font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all appearance-none"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                    >
                      <option value="Fashion">Fashion</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Watches">Watches</option>
                      <option value="Gadgets">Gadgets</option>
                      <option value="Groceries">Groceries</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-800 uppercase tracking-widest ml-1">Description</label>
                  <textarea 
                    className="w-full min-h-[120px] rounded-2xl border border-slate-200 bg-white px-4 py-4 text-lg font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all placeholder:font-medium"
                    placeholder="Tell your customers about this product..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>

              {error && <p className="text-red-500 font-bold bg-red-50 p-4 rounded-2xl border border-red-100">{error}</p>}

              <Button type="submit" size="lg" className="w-full h-16 rounded-2xl text-xl shadow-2xl shadow-indigo-100" disabled={loading}>
                {loading ? 'Adding Product...' : 'List Product'}
              </Button>
            </form>
          </div>

          <div className="hidden lg:block w-80">
            <div className="sticky top-24 bg-indigo-50 p-8 rounded-[40px] border border-indigo-100">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Tag className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4 uppercase">Tips for <br />Better Results</h3>
              <ul className="space-y-6 text-slate-600 font-bold text-sm">
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  Use clear, high-quality images of your product
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  Describe key features and specifications
                </li>
                <li className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  Keep your stock count updated daily
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
