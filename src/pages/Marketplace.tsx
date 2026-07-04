import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Filter, Star, MapPin, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: "Premium Catfish Starter",
    category: "Feed",
    price: "₦ 18,500",
    seller: "AquaNutrition Ltd",
    location: "Lagos, NG",
    rating: 4.8,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1f3ab899-5fdc-4559-9e05-24a60848a882/product-feed-png-7874a2ce-1783190315475.webp"
  },
  {
    id: 2,
    name: "Tilapia Fingerlings (1000pcs)",
    category: "Stock",
    price: "₦ 35,000",
    seller: "Piscora Hatcheries",
    location: "Ogun, NG",
    rating: 4.9,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1f3ab899-5fdc-4559-9e05-24a60848a882/product-fingerlings-png-0860fe65-1783190315074.webp"
  },
  {
    id: 3,
    name: "Industrial Pond Aerator",
    category: "Equipment",
    price: "₦ 125,000",
    seller: "FarmTech Solutions",
    location: "Abuja, NG",
    rating: 4.7,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1f3ab899-5fdc-4559-9e05-24a60848a882/product-equipment-png-c0e20c34-1783190315948.webp"
  }
];

const categories = ["All", "Feed", "Stock", "Equipment", "Services"];

const Marketplace = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="p-4 pt-10 border-b border-slate-100 flex items-center bg-white sticky top-0 z-10">
        <Link to="/dashboard" className="p-2 mr-2 text-slate-600">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="font-bold text-slate-900">Marketplace</h2>
      </div>

      <div className="bg-white p-6 space-y-6">
        <div className="flex items-center space-x-3 bg-slate-100 rounded-2xl px-4 py-1 border border-slate-200">
          <Search size={20} className="text-slate-400" />
          <Input 
            placeholder="Search feed, equipment, fingerlings..." 
            className="border-none bg-transparent focus:ring-0 h-10 shadow-none"
          />
          <button title="Filter" className="p-2 text-primary">
            <Filter size={20} />
          </button>
        </div>

        <div className="flex overflow-x-auto no-scrollbar space-x-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-colors ${
                activeCategory === cat 
                ? 'bg-primary text-white shadow-lg shadow-blue-500/20' 
                : 'bg-slate-100 text-slate-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Featured Products</h3>
          <button className="text-primary text-sm font-bold">See All</button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-white/90 text-primary border-none shadow-sm px-3 py-1 font-bold">
                  {product.category}
                </Badge>
              </div>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-slate-900 text-lg leading-tight">{product.name}</h4>
                  <div className="flex items-center text-amber-500 space-x-1">
                    <Star size={16} fill="currentColor" />
                    <span className="text-xs font-bold">{product.rating}</span>
                  </div>
                </div>
                <p className="text-sm font-medium text-slate-500 mb-4">{product.seller}</p>
                <div className="flex justify-between items-center">
                  <p className="text-2xl font-black text-secondary">{product.price}</p>
                  <div className="flex items-center text-slate-400 text-xs font-medium">
                    <MapPin size={14} className="mr-1" />
                    {product.location}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
