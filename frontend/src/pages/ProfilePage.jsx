import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../components/ui/Button';
import { User, Mail, Shield, ToggleRight, LogOut, Store, ArrowRight, ExternalLink } from 'lucide-react';
import API from '../lib/api';

const ProfilePage = () => {
  const { user, token, setAuth, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleSwitchRole = async () => {
    try {
      const response = await API.put('/auth/switch-role', {});
      const { data } = response.data;
      setAuth(data, token);
      if (data.role === 'shop_owner') {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error('Failed to switch role', err);
    }
  };

  if (!user) return <div className="p-20 text-center">Please login to view profile</div>;

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          {/* Header */}
          <div className="bg-indigo-600 p-12 md:p-16 text-center md:text-left relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
             <div className="relative flex flex-col md:flex-row items-center gap-8">
               <div className="w-32 h-32 bg-white rounded-[40px] flex items-center justify-center shadow-2xl relative">
                  <User className="w-16 h-16 text-indigo-600" />
                  <div className="absolute -bottom-2 -right-2 bg-emerald-500 border-4 border-white w-8 h-8 rounded-full" />
               </div>
               <div>
                 <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase leading-none mb-2">{user.name}</h1>
                 <p className="text-indigo-100 font-bold text-lg flex items-center justify-center md:justify-start gap-2">
                   <Mail className="w-5 h-5" />
                   {user.email}
                 </p>
               </div>
             </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Account Settings */}
              <div className="space-y-8">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-3">
                  Account Settings
                  <div className="h-1.5 w-1.5 bg-indigo-600 rounded-full" />
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-slate-200 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                        <Shield className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Security</p>
                        <p className="text-xs font-bold text-slate-400">Password and Privacy</p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                  </div>

                  <button 
                    onClick={handleSwitchRole}
                    className="w-full flex items-center justify-between p-6 bg-indigo-50/50 rounded-3xl border border-indigo-100 hover:border-indigo-200 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                        <ToggleRight className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-black text-indigo-600 uppercase tracking-tight">
                          {user.role === 'user' ? 'Become a Seller' : 'Switch to Customer'}
                        </p>
                        <p className="text-xs font-bold text-indigo-400">Open your own storefront</p>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-indigo-300 group-hover:translate-x-1 transition-all" />
                  </button>
                </div>
              </div>

              {/* Status/Badge */}
              <div className="space-y-8">
                 <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-3">
                   Current Role
                   <div className="h-1.5 w-1.5 bg-indigo-600 rounded-full" />
                 </h2>

                 <div className="aspect-square w-full max-w-[200px] mx-auto md:mx-0 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-center relative">
                    {user.role === 'shop_owner' ? (
                       <>
                         <Store className="w-12 h-12 text-indigo-600 mb-4" />
                         <p className="text-lg font-black text-slate-900 uppercase leading-none">Shop Owner</p>
                         <p className="text-[10px] font-bold text-slate-400 uppercase mt-2 tracking-widest">Verified Seller</p>
                       </>
                    ) : (
                       <>
                         <User className="w-12 h-12 text-slate-400 mb-4" />
                         <p className="text-lg font-black text-slate-900 uppercase leading-none">Customer</p>
                         <p className="text-[10px] font-bold text-slate-400 uppercase mt-2 tracking-widest">Community Member</p>
                       </>
                    )}
                 </div>
                 
                 <Button 
                   onClick={logout} 
                   variant="secondary" 
                    className="w-full h-14 rounded-2xl font-black text-red-500 hover:bg-red-50 hover:text-red-600 border-red-100 gap-3"
                 >
                   <LogOut className="w-5 h-5" />
                   Sign Out
                 </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
