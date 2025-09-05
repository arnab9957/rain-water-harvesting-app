import React, { useState } from 'react';
import { WelcomePage } from './components/WelcomePage';
import { LocationSelection } from './components/LocationSelection';
import { RoofMeasurements } from './components/RoofMeasurements';
import { TankSizeSelection } from './components/TankSizeSelection';
import { ResultsPage } from './components/ResultsPage';

export type AppData = {
  district: string;
  roofType: 'flat' | 'sloped';
  length: number;
  width: number;
  roofArea: number;
  tankSize: number;
  currentWaterCost: number;
  wellDepth: number;
  wellWidth: number;
};

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [appData, setAppData] = useState<AppData>({
    district: '',
    roofType: 'flat',
    length: 0,
    width: 0,
    roofArea: 0,
    tankSize: 0,
    currentWaterCost: 0,
    wellDepth: 0,
    wellWidth: 0,
  });

  const updateData = (newData: Partial<AppData>) => {
    setAppData(prev => ({ ...prev, ...newData }));
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const renderStep = () => {
    if (!isLoggedIn) {
      return <WelcomePage onLogin={() => setIsLoggedIn(true)} />;
    }

    switch (currentStep) {
      case 0:
        return (
          <LocationSelection
            data={appData}
            updateData={updateData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 1:
        return (
          <RoofMeasurements
            data={appData}
            updateData={updateData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 2:
        return (
          <TankSizeSelection
            data={appData}
            updateData={updateData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 3:
        return (
          <ResultsPage
            data={appData}
            updateData={updateData}
            onPrev={prevStep}
          />
        );
      default:
        return (
          <LocationSelection
            data={appData}
            updateData={updateData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-sky-50">
      {renderStep()}
    </div>
  );
}