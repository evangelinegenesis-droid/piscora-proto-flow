import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Logged in successfully!');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col p-6 pt-16">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back! 👋</h1>
        <p className="text-muted-foreground">Log in to manage your fish farm effortlessly.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 flex-1">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="name@example.com" 
            className="h-12 rounded-xl"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" title="Forgot Password" className="text-sm font-semibold text-primary">
              Forgot?
            </Link>
          </div>
          <Input 
            id="password" 
            type="password" 
            placeholder="••••••••" 
            className="h-12 rounded-xl"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <Button type="submit" className="w-full h-14 rounded-2xl text-lg font-semibold bg-primary hover:bg-primary/90 mt-4">
          Log In
        </Button>

        <div className="text-center pt-4">
          <p className="text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary font-bold">Sign Up</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
