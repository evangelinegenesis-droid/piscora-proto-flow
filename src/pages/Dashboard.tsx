import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Waves, Users, Refrigerator, ClipboardList, Calculator, MessageSquare, ShoppingBag, TrendingUp, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [userName] = useState("David");
  
  const stats = [
    { label: "Active Ponds", value: "8", icon: Waves, color: "text-primary", bg: "bg-blue-50" },
    { label: "Fish Population", value: "12.5k", icon: Users, color: "text-secondary", bg: "bg-green-50" },
    { label: "Feed Remaining", value: "450kg", icon: Refrigerator, color: "text-destructive", bg: "bg-orange-50" },
    { label: "Today's Tasks", value: "4/6", icon: ClipboardList, color: "text-purple-500", bg: "bg-purple-50" },
  ];

  const quickActions = [
    { label: "Smart Assistant", icon: MessageSquare, path: "/assistant", color: "bg-blue-500" },
    { label: "Feed Calculator", icon: Calculator, path: "/calculator", color: "bg-emerald-500" },
    { label: "Marketplace", icon: ShoppingBag, path: "/marketplace", color: "bg-orange-500" },
    { label: "Farm Records", icon: TrendingUp, path: "/records", color: "bg-purple-500" },
  ];

  return (
    <div className="min-h-screen bg-white pb-10">
      {/* Header */}
      <div className="p-6 pt-10 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Good Morning, {userName} 👋</h2>
          <p className="text-muted-foreground text-sm font-medium">Here's what's happening today.</p>
        </div>
        <button title="Notifications" className="relative p-2 bg-slate-50 rounded-full border border-slate-100 shadow-sm">
          <Bell size={20} className="text-slate-600" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
        </button>
      </div>

      {/* Stats Cards - Horizontal Scroll */}
      <div className="overflow-x-auto px-6 no-scrollbar pb-4 flex space-x-4">
        {stats.map((stat, i) => (
          <Card key={i} className="min-w-[150px] border-none shadow-md rounded-2xl bg-white">
            <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{stat.value}</p>
                <p className="text-[10px] font-medium text-muted-foreground whitespace-nowrap">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action, i) => (
            <Link key={i} to={action.path} className="group">
              <Card className="border-none shadow-sm rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                <CardContent className="p-5 flex flex-col items-center justify-center space-y-3">
                  <div className={`p-4 rounded-2xl ${action.color} text-white shadow-lg shadow-${action.color}/20 group-hover:scale-105 transition-transform`}>
                    <action.icon size={26} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{action.label}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Today's Recommendation */}
      <div className="px-6">
        <div className="bg-primary rounded-3xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <Badge className="bg-white/20 hover:bg-white/30 border-none text-white mb-3 px-3 py-1">
              Today's Recommendation
            </Badge>
            <h4 className="text-xl font-bold mb-2">Optimal Feeding Window</h4>
            <p className="text-blue-50 text-sm leading-relaxed mb-4">
              Based on the current water temperature (27°C) and dissolved oxygen levels, 10:30 AM is the ideal time to feed Pond 4.
            </p>
            <Button className="bg-white text-primary hover:bg-blue-50 font-bold rounded-xl h-11 px-6">
              View Pond Details
            </Button>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
