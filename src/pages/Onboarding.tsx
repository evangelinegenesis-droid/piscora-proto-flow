import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const onboardingData = [
  {
    title: "Smart Farm Management",
    description: "Track your ponds, fish population, and health in real-time with our intuitive dashboard.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1f3ab899-5fdc-4559-9e05-24a60848a882/onboarding-smart-farm-png-458cae27-1783190316034.webp"
  },
  {
    title: "Marketplace",
    description: "Buy quality feed, fingerlings, and equipment directly from trusted suppliers and sell your harvest.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1f3ab899-5fdc-4559-9e05-24a60848a882/onboarding-marketplace-png-05ce73a4-1783190315301.webp"
  },
  {
    title: "Intelligent Farming Assistance",
    description: "Get instant AI-powered advice on fish health, feed optimization, and best practices.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/1f3ab899-5fdc-4559-9e05-24a60848a882/onboarding-assistant-png-3efbb81e-1783190315319.webp"
  }
];

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < onboardingData.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      navigate('/login');
    }
  };

  const handleSkip = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-6">
      <div className="flex justify-end pt-4">
        <button 
          onClick={handleSkip}
          className="text-muted-foreground font-medium hover:text-primary transition-colors"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
        <div className="w-full max-w-sm aspect-square relative">
          <img 
            src={onboardingData[currentStep].image} 
            alt={onboardingData[currentStep].title}
            className="w-full h-full object-contain rounded-3xl"
          />
        </div>

        <div className="space-y-4 px-4">
          <h2 className="text-2xl font-bold text-slate-900">{onboardingData[currentStep].title}</h2>
          <p className="text-muted-foreground leading-relaxed">
            {onboardingData[currentStep].description}
          </p>
        </div>

        <div className="flex space-x-2">
          {onboardingData.map((_, idx) => (
            <div 
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentStep ? 'w-8 bg-primary' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="pb-12 pt-8">
        <Button 
          onClick={handleNext}
          className="w-full h-14 rounded-2xl text-lg font-semibold bg-primary hover:bg-primary/90"
        >
          {currentStep === onboardingData.length - 1 ? "Get Started" : "Next"}
          {currentStep !== onboardingData.length - 1 && <ChevronRight className="ml-2 h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;
