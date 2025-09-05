import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ChevronLeft, Container } from 'lucide-react';
import { AppData } from '../App';

interface TankSizeSelectionProps {
  data: AppData;
  updateData: (data: Partial<AppData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const tankSizes = [
  { size: 200, label: '200L', description: 'Small household', color: 'from-blue-400 to-blue-500' },
  { size: 500, label: '500L', description: 'Medium family', color: 'from-emerald-400 to-emerald-500' },
  { size: 750, label: '750L', description: 'Large family', color: 'from-orange-400 to-orange-500' },
  { size: 1000, label: '1000L', description: 'Extra large', color: 'from-purple-400 to-purple-500' },
];

export function TankSizeSelection({ data, updateData, onNext, onPrev }: TankSizeSelectionProps) {
  const handleTankSelection = (size: number) => {
    updateData({ tankSize: size });
  };

  const canProceed = data.tankSize > 0;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-emerald-50 to-sky-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm">
        <Button variant="ghost" size="sm" onClick={onPrev} className="p-2">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-semibold text-lg">Tank Size</h1>
        <div className="w-9 h-9" /> {/* Spacer */}
      </div>

      <div className="flex-1 p-6 space-y-6">
        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        </div>

        {/* Header */}
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Container className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Choose Tank Size</h2>
          <p className="text-gray-600">Select the storage capacity that suits your needs</p>
        </div>

        {/* Tank Size Grid */}
        <div className="grid grid-cols-2 gap-4">
          {tankSizes.map((tank) => (
            <Card
              key={tank.size}
              className={`cursor-pointer transition-all duration-200 border-0 shadow-lg ${
                data.tankSize === tank.size
                  ? 'ring-4 ring-emerald-300 scale-105'
                  : 'hover:scale-102'
              }`}
              onClick={() => handleTankSelection(tank.size)}
            >
              <div className={`p-6 bg-gradient-to-br ${tank.color} text-white rounded-lg`}>
                <div className="text-center">
                  <Container className="w-8 h-8 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-1">{tank.label}</div>
                  <div className="text-sm opacity-90">{tank.description}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Selected Tank Info */}
        {data.tankSize > 0 && (
          <Card className="p-6 bg-gradient-to-r from-emerald-500 to-sky-500 text-white border-0 shadow-lg">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Selected Tank</h3>
              <div className="flex items-center justify-center space-x-2">
                <Container className="w-6 h-6" />
                <span className="text-2xl font-bold">{data.tankSize}L</span>
              </div>
              <p className="text-emerald-100 mt-2">
                Perfect for storing rainwater from your {data.roofArea.toFixed(0)}m² roof
              </p>
            </div>
          </Card>
        )}

        {/* Recommendation */}
        <Card className="p-4 bg-amber-50 border-amber-200">
          <div className="text-center">
            <p className="text-sm text-amber-800">
              💡 <strong>Tip:</strong> Larger tanks collect more water but require more space. 
              Choose based on your available area and budget.
            </p>
          </div>
        </Card>
      </div>

      {/* Bottom Button */}
      <div className="p-6 bg-white/80 backdrop-blur-sm">
        <Button 
          onClick={onNext}
          disabled={!canProceed}
          size="lg" 
          className="w-full h-14 text-lg bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl"
        >
          View Results
        </Button>
      </div>
    </div>
  );
}