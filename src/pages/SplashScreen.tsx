import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 3500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative overflow-hidden">
      <div className="ripple-container absolute inset-0 flex items-center justify-center">
        <div className="ripple w-64 h-64" />
        <div className="ripple w-64 h-64" style={{ animationDelay: '0.5s' }} />
        <div className="ripple w-64 h-64" style={{ animationDelay: '1s' }} />
      </div>
      
      <div className="relative z-10 flex flex-col items-center">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1f3ab899-5fdc-4559-9e05-24a60848a882/piscora-logo-png-1b9e7720-1783190314875.webp" 
          alt="Piscora Logo" 
          className="w-32 h-32 mb-6 object-contain"
        />
        <h1 className="text-4xl font-bold text-primary mb-2">Piscora</h1>
        <p className="text-secondary font-medium animate-fade-in">
          Growing Aquaculture. Together.
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
