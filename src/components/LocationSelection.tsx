import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ChevronLeft, MapPin } from 'lucide-react';
import { AppData } from '../App';

interface LocationSelectionProps {
  data: AppData;
  updateData: (data: Partial<AppData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const westBengalDistricts = [
  'Alipurduar', 'Bankura', 'Birbhum', 'Cooch Behar', 'Dakshin Dinajpur', 
  'Darjeeling', 'Hooghly', 'Howrah', 'Jalpaiguri', 'Jhargram', 
  'Kalimpong', 'Kolkata', 'Malda', 'Murshidabad', 'Nadia', 
  'North 24 Parganas', 'Paschim Bardhaman', 'Paschim Medinipur', 'Purba Bardhaman', 
  'Purba Medinipur', 'Purulia', 'South 24 Parganas', 'Uttar Dinajpur'
];

export function LocationSelection({ data, updateData, onNext, onPrev }: LocationSelectionProps) {
  const canProceed = data.district;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-emerald-50 to-sky-50">
      {/* Header */}
      <div className="flex items-center justify-center p-4 bg-white/80 backdrop-blur-sm">
        <h1 className="font-semibold text-lg">Select District</h1>
      </div>

      <div className="flex-1 p-6 space-y-6">
        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        </div>

        {/* Location Icon */}
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Select Your District</h2>
          <p className="text-gray-600">Choose your district in West Bengal for accurate rainfall data</p>
        </div>

        {/* Selection Card */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Select District
          </label>
          <Select value={data.district} onValueChange={(value) => updateData({ district: value })}>
            <SelectTrigger className="h-14 text-base">
              <SelectValue placeholder="Choose your district in West Bengal" />
            </SelectTrigger>
            <SelectContent>
              {westBengalDistricts.map((district) => (
                <SelectItem key={district} value={district} className="text-base py-3">
                  {district}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Card>

        {data.district && (
          <Card className="p-4 bg-gradient-to-r from-emerald-100 to-sky-100 border-emerald-200">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-800">
                Selected: {data.district}, West Bengal
              </span>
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