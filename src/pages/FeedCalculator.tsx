import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, Calculator, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeedCalculator = () => {
  const [formData, setFormData] = useState({
    species: 'tilapia',
    count: '1000',
    weight: '150',
    feedType: 'starter'
  });

  const [results, setResults] = useState<{daily: number, monthly: number, cost: number} | null>(null);

  const calculateFeed = () => {
    const count = parseFloat(formData.count);
    const weight = parseFloat(formData.weight);
    
    // Simple mock logic for aquaculture feeding rates
    // Feeding rate is usually 2-3% of body weight for 150g fish
    const totalBiomass = (count * weight) / 1000; // in kg
    const feedingRate = weight < 50 ? 0.05 : weight < 200 ? 0.03 : 0.02;
    
    const daily = totalBiomass * feedingRate;
    const monthly = daily * 30;
    const cost = monthly * 1200; // Mock price per kg

    setResults({ daily, monthly, cost });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="p-4 pt-10 border-b border-slate-100 flex items-center bg-white sticky top-0 z-10">
        <Link to="/dashboard" className="p-2 mr-2 text-slate-600">
          <ChevronLeft size={24} />
        </Link>
        <h2 className="font-bold text-slate-900">Feed Calculator</h2>
      </div>

      <div className="p-6 space-y-8">
        <div className="bg-emerald-50 p-4 rounded-2xl flex items-start space-x-3 border border-emerald-100">
          <Info className="text-secondary shrink-0 mt-0.5" size={20} />
          <p className="text-xs text-secondary font-medium leading-relaxed">
            Ensure you have accurate weight measurements to get the most precise feeding schedule.
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Fish Species</Label>
            <Select 
              value={formData.species} 
              onValueChange={(v) => setFormData({...formData, species: v})}
            >
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="Select species" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tilapia">Tilapia</SelectItem>
                <SelectItem value="catfish">Catfish</SelectItem>
                <SelectItem value="carp">Carp</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Number of Fish</Label>
            <Input 
              type="number" 
              className="h-12 rounded-xl"
              value={formData.count}
              onChange={(e) => setFormData({...formData, count: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label>Average Weight (grams)</Label>
            <Input 
              type="number" 
              className="h-12 rounded-xl"
              value={formData.weight}
              onChange={(e) => setFormData({...formData, weight: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label>Feed Type</Label>
            <Select 
              value={formData.feedType} 
              onValueChange={(v) => setFormData({...formData, feedType: v})}
            >
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="Select feed type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="starter">Starter (Crumble)</SelectItem>
                <SelectItem value="grower">Grower (2mm Pellet)</SelectItem>
                <SelectItem value="finisher">Finisher (4mm Pellet)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={calculateFeed}
            className="w-full h-14 rounded-2xl text-lg font-semibold bg-primary hover:bg-primary/90"
          >
            Calculate Requirements
            <Calculator className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {results && (
          <div className="space-y-4 pt-4 animate-fade-in">
            <h3 className="font-bold text-slate-900">Calculated Results</h3>
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-none shadow-md bg-white rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Daily Feed</p>
                  <p className="text-xl font-bold text-primary">{results.daily.toFixed(2)} kg</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-md bg-white rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Monthly Feed</p>
                  <p className="text-xl font-bold text-primary">{results.monthly.toFixed(1)} kg</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-md bg-white rounded-2xl col-span-2">
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase mb-1">Estimated Monthly Cost</p>
                    <p className="text-2xl font-bold text-secondary">₦ {results.cost.toLocaleString()}</p>
                  </div>
                  <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center text-secondary font-bold">
                    ₦
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedCalculator;
