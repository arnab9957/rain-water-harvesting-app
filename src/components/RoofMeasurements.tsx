import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { ChevronLeft, Home, Calculator } from 'lucide-react';
import { AppData } from '../App';

interface RoofMeasurementsProps {
  data: AppData;
  updateData: (data: Partial<AppData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function RoofMeasurements({ data, updateData, onNext, onPrev }: RoofMeasurementsProps) {
  const handleRoofTypeChange = (type: 'flat' | 'sloped') => {
    updateData({ roofType: type });
  };

  const handleDimensionChange = (field: 'length' | 'width', value: string) => {
    const numValue = parseFloat(value) || 0;
    updateData({ [field]: numValue });
  };

  const calculateArea = () => {
    const area = data.length * data.width;
    updateData({ roofArea: area });
  };

  const canProceed = data.roofArea > 0;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-emerald-50 to-sky-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm">
        <Button variant="ghost" size="sm" onClick={onPrev} className="p-2">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-semibold text-lg">Roof Details</h1>
        <div className="w-9 h-9" /> {/* Spacer */}
      </div>

      <div className="flex-1 p-6 space-y-6">
        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        </div>

        {/* Header */}
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Home className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Measure Your Roof</h2>
          <p className="text-gray-600">Tell us about your roof to calculate water collection</p>
        </div>

        {/* Roof Type Selection */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Roof Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={data.roofType === 'flat' ? 'default' : 'outline'}
              onClick={() => handleRoofTypeChange('flat')}
              className={`h-16 text-base ${
                data.roofType === 'flat' 
                  ? 'bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700' 
                  : 'border-2 hover:border-emerald-300'
              }`}
            >
              <div className="text-center">
                <div className="font-semibold">Flat Roof</div>
                <div className="text-xs opacity-80">0° slope</div>
              </div>
            </Button>
            <Button
              variant={data.roofType === 'sloped' ? 'default' : 'outline'}
              onClick={() => handleRoofTypeChange('sloped')}
              className={`h-16 text-base ${
                data.roofType === 'sloped' 
                  ? 'bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700' 
                  : 'border-2 hover:border-emerald-300'
              }`}
            >
              <div className="text-center">
                <div className="font-semibold">Sloped Roof</div>
                <div className="text-xs opacity-80">Angled</div>
              </div>
            </Button>
          </div>
        </Card>

        {/* Measurements */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Roof Measurements
          </label>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Length (meters)</label>
              <Input
                type="number"
                placeholder="Enter length"
                value={data.length || ''}
                onChange={(e) => handleDimensionChange('length', e.target.value)}
                className="h-12 text-base"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Width (meters)</label>
              <Input
                type="number"
                placeholder="Enter width"
                value={data.width || ''}
                onChange={(e) => handleDimensionChange('width', e.target.value)}
                className="h-12 text-base"
              />
            </div>
            
            <Button
              onClick={calculateArea}
              disabled={!data.length || !data.width}
              className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:opacity-50"
            >
              <Calculator className="w-4 h-4 mr-2" />
              Calculate Area
            </Button>
          </div>
        </Card>

        {/* Calculated Area */}
        {data.roofArea > 0 && (
          <Card className="p-6 bg-gradient-to-r from-emerald-500 to-sky-500 text-white border-0 shadow-lg">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Your Roof Area</h3>
              <div className="text-4xl font-bold mb-1">{data.roofArea.toFixed(1)}</div>
              <div className="text-emerald-100">square meters</div>
            </div>
          </Card>
        )}
      </div>

      {/* Bottom Button */}
      <div className="p-6 bg-white/80 backdrop-blur-sm">
        <Button 
          onClick={onNext}
          disabled={!canProceed}
          size="lg" 
          className="w-full h-14 text-lg bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}