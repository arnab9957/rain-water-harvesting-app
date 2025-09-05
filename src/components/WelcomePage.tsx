import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Droplets, Leaf, Lock, User } from 'lucide-react';

interface WelcomePageProps {
  onLogin: () => void;
}

export function WelcomePage({ onLogin }: WelcomePageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      onLogin();
    }
  };

  const handleGuestLogin = () => {
    onLogin();
  };
  return (
    <div className="flex flex-col min-h-screen p-6 justify-center items-center">
      <div className="w-full max-w-sm space-y-6">
        {/* Logo and Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center">
                <Droplets className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-8 h-8 bg-emerald-400 rounded-full flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-800">RainHarvest</h1>
            <p className="text-gray-600">Smart Rainwater Calculator</p>
          </div>
        </div>

        {/* Login Form */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className="text-gray-600 text-sm">
                {isSignUp ? 'Sign up to get started' : 'Sign in to your account'}
              </p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-12 pl-10 text-base"
                  required
                />
              </div>
              
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pl-10 text-base"
                  required
                />
              </div>
            </div>

            <Button 
              type="submit"
              size="lg" 
              className="w-full h-12 text-lg bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700 rounded-xl"
            >
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-emerald-600 hover:text-emerald-700"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <hr className="flex-1" />
              <span className="text-xs">OR</span>
              <hr className="flex-1" />
            </div>
            
            <Button 
              onClick={handleGuestLogin}
              variant="outline"
              size="lg" 
              className="w-full h-12 mt-4 text-base border-2 hover:bg-gray-50"
            >
              Continue as Guest
            </Button>
          </div>
        </Card>

        {/* App Description */}
        <Card className="p-4 bg-gradient-to-r from-emerald-500 to-sky-500 text-white border-0 shadow-lg">
          <h3 className="font-semibold mb-2">Rainwater Harvesting Calculator</h3>
          <p className="text-emerald-100 text-sm">
            Calculate your water collection potential and discover savings for West Bengal households
          </p>
        </Card>

        <p className="text-center text-xs text-gray-500">
          Made for Indian households • 100% Free
        </p>
      </div>
    </div>
  );
}