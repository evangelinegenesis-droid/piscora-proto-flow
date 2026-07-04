import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    toast.success('Password reset link sent to your email!');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col p-6 pt-10">
      <Link to="/login" className="mb-8 p-2 -ml-2 text-slate-600 self-start">
        <ChevronLeft size={24} />
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Forgot Password?</h1>
        <p className="text-muted-foreground leading-relaxed">
          Enter the email address associated with your account and we'll send you a link to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 flex-1">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="name@example.com" 
            className="h-12 rounded-xl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <Button type="submit" className="w-full h-14 rounded-2xl text-lg font-semibold bg-primary hover:bg-primary/90 mt-4">
          Send Reset Link
        </Button>

        <div className="text-center pt-4">
          <p className="text-muted-foreground">
            Remembered your password?{' '}
            <Link to="/login" className="text-primary font-bold">Log In</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
