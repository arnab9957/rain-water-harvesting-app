import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { ChevronLeft, Droplets, TrendingUp, Leaf, IndianRupee, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AppData } from '../App';

interface ResultsPageProps {
  data: AppData;
  updateData: (data: Partial<AppData>) => void;
  onPrev: () => void;
}

// Mock rainfall data for West Bengal districts (mm/year)
const rainfallData: { [key: string]: number } = {
  'Alipurduar': 3200, 'Bankura': 1400, 'Birbhum': 1350, 'Cooch Behar': 2800, 'Dakshin Dinajpur': 1600,
  'Darjeeling': 3000, 'Hooghly': 1550, 'Howrah': 1600, 'Jalpaiguri': 3100, 'Jhargram': 1450,
  'Kalimpong': 2900, 'Kolkata': 1600, 'Malda': 1700, 'Murshidabad': 1500, 'Nadia': 1550,
  'North 24 Parganas': 1650, 'Paschim Bardhaman': 1400, 'Paschim Medinipur': 1500, 'Purba Bardhaman': 1450,
  'Purba Medinipur': 1750, 'Purulia': 1300, 'South 24 Parganas': 1700, 'Uttar Dinajpur': 1800,
  'Default': 1600
};

export function ResultsPage({ data, updateData, onPrev }: ResultsPageProps) {
  const [showCostInput, setShowCostInput] = useState(!data.currentWaterCost);
  const [showWellInput, setShowWellInput] = useState(!data.wellDepth || !data.wellWidth);

  // Calculations
  const annualRainfall = rainfallData[data.district] || rainfallData['Default'];
  const collectionEfficiency = 0.8; // 80% efficiency
  const annualWaterCollection = (data.roofArea * annualRainfall * collectionEfficiency) / 1000; // in liters
  const suggestedWellSize = Math.ceil(data.roofArea * 0.1); // 10% of roof area in cubic meters

  // Financial calculations
  const waterSavedPerYear = Math.min(annualWaterCollection, data.tankSize * 365 * 0.7); // 70% utilization
  const costSavingsPerYear = (waterSavedPerYear * data.currentWaterCost) / 1000; // Cost per 1000L

  // Chart data for savings comparison
  const chartData = [
    { year: 'Year 1', savings: costSavingsPerYear },
    { year: 'Year 3', savings: costSavingsPerYear * 3 },
    { year: 'Year 5', savings: costSavingsPerYear * 5 },
  ];

  const handleCostSubmit = () => {
    setShowCostInput(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-emerald-50 to-sky-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm">
        <Button variant="ghost" size="sm" onClick={onPrev} className="p-2">
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-semibold text-lg">Your Results</h1>
        <div className="w-9 h-9" /> {/* Spacer */}
      </div>

      <div className="flex-1 p-6 space-y-6 pb-20">
        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
        </div>

        {/* Results Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Results Summary</h2>
          <p className="text-gray-600">Your rainwater harvesting calculation for {data.district}</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg">
            <div className="text-center">
              <Droplets className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold">{data.roofArea.toFixed(0)}</div>
              <div className="text-xs text-blue-100">Roof Area (m²)</div>
            </div>
          </Card>
          
          <Card className="p-4 bg-gradient-to-br from-teal-500 to-teal-600 text-white border-0 shadow-lg">
            <div className="text-center">
              <BarChart3 className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold">{annualRainfall}</div>
              <div className="text-xs text-teal-100">Annual Rainfall (mm)</div>
            </div>
          </Card>
        </div>

        {/* Water Collection Results */}
        <Card className="p-6 bg-gradient-to-r from-emerald-500 to-sky-500 text-white border-0 shadow-lg">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">💧 Annual Water Collection</h3>
            <div className="text-5xl font-bold mb-2">{annualWaterCollection.toLocaleString()}</div>
            <div className="text-emerald-100 text-lg">Liters per year</div>
            <p className="text-emerald-100 text-sm mt-2">
              That's enough water for your household needs!
            </p>
          </div>
        </Card>

        {/* Well Size Input/Display */}
        {showWellInput ? (
          <Card className="p-6 bg-gradient-to-r from-blue-100 to-cyan-100 border-blue-200">
            <h3 className="font-semibold text-lg mb-4">🕳️ Underground Well Dimensions</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Depth (meters)
                  </label>
                  <Input
                    type="number"
                    placeholder="e.g., 10"
                    value={data.wellDepth || ''}
                    onChange={(e) => updateData({ wellDepth: parseFloat(e.target.value) || 0 })}
                    className="h-12 text-base"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Width (meters)
                  </label>
                  <Input
                    type="number"
                    placeholder="e.g., 2"
                    value={data.wellWidth || ''}
                    onChange={(e) => updateData({ wellWidth: parseFloat(e.target.value) || 0 })}
                    className="h-12 text-base"
                  />
                </div>
              </div>
              <Button
                onClick={() => setShowWellInput(false)}
                disabled={!data.wellDepth || !data.wellWidth}
                className="w-full h-12 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
              >
                Calculate Well Capacity
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <h3 className="font-semibold text-lg mb-4">🕳️ Underground Well Specifications</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">{data.wellDepth}m</div>
                <div className="text-gray-600">Depth</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">{data.wellWidth}m</div>
                <div className="text-gray-600">Width</div>
              </div>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-800">
                Total Capacity: {(data.wellDepth * data.wellWidth * data.wellWidth * Math.PI * 0.25).toFixed(1)}m³
              </div>
              <div className="text-sm text-gray-600">
                ({(data.wellDepth * data.wellWidth * data.wellWidth * Math.PI * 0.25 * 1000).toLocaleString()} Liters)
              </div>
            </div>
          </Card>
        )}

        {/* Cost Input */}
        {showCostInput ? (
          <Card className="p-6 bg-gradient-to-r from-orange-100 to-red-100 border-orange-200">
            <h3 className="font-semibold text-lg mb-4">💰 Current Water Costs</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  What do you pay annually for water? (₹)
                </label>
                <Input
                  type="number"
                  placeholder="e.g., 12000"
                  value={data.currentWaterCost || ''}
                  onChange={(e) => updateData({ currentWaterCost: parseFloat(e.target.value) || 0 })}
                  className="h-12 text-base"
                />
              </div>
              <Button
                onClick={handleCostSubmit}
                disabled={!data.currentWaterCost}
                className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
              >
                Calculate Savings
              </Button>
            </div>
          </Card>
        ) : (
          <>
            {/* Financial Savings */}
            <Card className="p-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 shadow-lg">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">💰 FINANCIAL SAVINGS</h3>
                <div className="text-4xl font-bold mb-2">₹{costSavingsPerYear.toLocaleString()}</div>
                <div className="text-green-100 text-lg">Saved per year!</div>
              </div>
            </Card>

            {/* Environmental Impact */}
            <Card className="p-6 bg-gradient-to-r from-teal-500 to-cyan-600 text-white border-0 shadow-lg">
              <div className="text-center">
                <Leaf className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">🌱 WATER SAVINGS</h3>
                <div className="text-4xl font-bold mb-2">{waterSavedPerYear.toLocaleString()}</div>
                <div className="text-teal-100 text-lg">Liters saved annually!</div>
                <p className="text-teal-100 text-sm mt-2">
                  Reduce dependency on groundwater by {Math.round((waterSavedPerYear / 50000) * 100)}%
                </p>
              </div>
            </Card>

            {/* Savings Chart */}
            <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <h3 className="font-semibold text-lg mb-4">📈 Long-term Savings Projection</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(value) => `₹${value.toLocaleString()}`} />
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Total Savings']} />
                    <Line 
                      type="monotone" 
                      dataKey="savings" 
                      stroke="#059669" 
                      strokeWidth={3}
                      dot={{ fill: '#059669', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </>
        )}

        {/* Action Cards */}
        <div className="grid grid-cols-1 gap-4 pt-6">
          <Card className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 shadow-lg">
            <h3 className="font-semibold text-lg mb-2">🚀 Ready to Get Started?</h3>
            <p className="text-purple-100 text-sm mb-4">
              Contact local contractors or government schemes for rainwater harvesting installation
            </p>
            <Button variant="secondary" className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30">
              Find Contractors
            </Button>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="h-12 border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50"
              onClick={() => window.location.reload()}
            >
              New Calculation
            </Button>
            
            <Button
              className="h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
            >
              Compare Options
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}