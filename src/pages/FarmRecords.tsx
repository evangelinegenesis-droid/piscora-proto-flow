import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, TrendingUp, ArrowDownRight, ArrowUpRight, DollarSign, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Jan', revenue: 450000, expenses: 320000, profit: 130000 },
  { name: 'Feb', revenue: 520000, expenses: 380000, profit: 140000 },
  { name: 'Mar', revenue: 480000, expenses: 410000, profit: 70000 },
  { name: 'Apr', revenue: 610000, expenses: 420000, profit: 190000 },
  { name: 'May', revenue: 750000, expenses: 450000, profit: 300000 },
  { name: 'Jun', revenue: 890000, expenses: 480000, profit: 410000 },
];

const FarmRecords = () => {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="p-4 pt-10 border-b border-slate-100 flex items-center bg-white sticky top-0 z-10">
        <Link to="/dashboard" className="p-2 mr-2 text-slate-600">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="font-bold text-slate-900">Farm Records</h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-none shadow-sm rounded-3xl bg-white">
            <CardContent className="p-5">
              <div className="p-2 w-10 h-10 bg-emerald-50 text-secondary rounded-xl mb-3 flex items-center justify-center">
                <ArrowUpRight size={20} />
              </div>
              <p className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Monthly Revenue</p>
              <p className="text-xl font-bold text-slate-900">₦ 890k</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm rounded-3xl bg-white">
            <CardContent className="p-5">
              <div className="p-2 w-10 h-10 bg-orange-50 text-destructive rounded-xl mb-3 flex items-center justify-center">
                <ArrowDownRight size={20} />
              </div>
              <p className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Total Expenses</p>
              <p className="text-xl font-bold text-slate-900">₦ 480k</p>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
          <CardHeader className="p-6 pb-2">
            <CardTitle className="text-lg font-bold">Financial Performance</CardTitle>
          </CardHeader>
          <CardContent className="p-0 h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2E8B57" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2E8B57" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="profit" 
                  stroke="#2E8B57" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorProfit)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Record Sections */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800">Categories</h3>
          {[
            { label: "Sales & Harvests", icon: DollarSign, count: "24 records", color: "bg-blue-50 text-blue-600" },
            { label: "Expenses", icon: TrendingUp, count: "89 records", color: "bg-red-50 text-red-600" },
            { label: "Fish Mortality", icon: Target, count: "5 records", color: "bg-slate-50 text-slate-600" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{item.label}</h4>
                  <p className="text-xs text-muted-foreground">{item.count}</p>
                </div>
              </div>
              <button className="text-primary font-bold text-xs">View All</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FarmRecords;
