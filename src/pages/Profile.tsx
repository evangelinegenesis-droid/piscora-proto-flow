import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, User, Settings, Globe, Bell, HelpCircle, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="p-4 pt-10 border-b border-slate-100 flex items-center bg-white sticky top-0 z-10">
        <Link to="/dashboard" className="p-2 mr-2 text-slate-600">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="font-bold text-slate-900">My Profile</h2>
      </div>

      <div className="p-6 space-y-8">
        {/* User Header */}
        <div className="flex flex-col items-center space-y-3">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary border-4 border-white shadow-sm">
            <User size={48} />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-900">David Olusegun</h3>
            <p className="text-sm text-muted-foreground font-medium">David's Aqua Hub • Lagos, NG</p>
          </div>
          <button className="text-xs font-bold text-primary bg-blue-50 px-4 py-2 rounded-full">
            Edit Profile
          </button>
        </div>

        {/* Menu Sections */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-wider ml-2">Settings</h4>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
              {[
                { label: "Farm Details", icon: Settings, color: "text-blue-500" },
                { label: "Language", icon: Globe, color: "text-emerald-500", value: "English" },
                { label: "Notifications", icon: Bell, color: "text-orange-500" },
              ].map((item, i) => (
                <div key={i} className={`flex items-center justify-between p-4 ${i !== 2 ? 'border-b border-slate-50' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <item.icon size={20} className={item.color} />
                    <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.value && <span className="text-xs text-muted-foreground font-bold">{item.value}</span>}
                    <ChevronLeft size={16} className="text-slate-300 rotate-180" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-wider ml-2">Support</h4>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
              {[
                { label: "Help & Support", icon: HelpCircle, color: "text-purple-500" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4">
                  <div className="flex items-center space-x-4">
                    <item.icon size={20} className={item.color} />
                    <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                  </div>
                  <ChevronLeft size={16} className="text-slate-300 rotate-180" />
                </div>
              ))}
            </div>
          </div>

          <button className="w-full flex items-center justify-center space-x-2 p-4 text-destructive font-bold bg-orange-50 rounded-2xl">
            <LogOut size={20} />
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
