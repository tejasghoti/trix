import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Zap } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto animate-slide-bottom">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/30">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="text-primary">TR</span>IX
          </span>
        </div>

        {/* 404 */}
        <div className="mb-6">
          <p className="text-8xl font-black text-primary/20 leading-none select-none">404</p>
          <h1 className="text-2xl font-bold text-slate-900 mt-2 mb-3">Page not found</h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Looks like you've wandered off the map. The page you're looking for doesn't exist or may have been moved.
          </p>
        </div>

        <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-xl shadow-md shadow-primary/20 px-6">
          <Link to="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
