import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { loginMockUser } from '@/lib/authService';
import { useNavigate } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { toast } from 'sonner';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const user = await loginMockUser();
      toast.success('Welcome to the TRIX-Verse', { description: `You are now known as ${user.handle}` });
      navigate('/katta');
    } catch (err) {
      toast.error('Auth Failed', { description: 'Could not connect to the network.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper bg-noise font-sans text-black flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex items-center justify-center p-4 mt-20">
        <div className="max-w-md w-full comic-panel bg-white p-8 animate-pop-in">
          
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 border-4 border-black bg-yellow-400 flex items-center justify-center shadow-[4px_4px_0_rgba(10,10,10,1)] transform -rotate-3">
              <Zap className="h-8 w-8 text-black fill-black" />
            </div>
          </div>

          <h1 className="text-5xl font-black uppercase text-center mb-2" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
            {isLogin ? 'jack in' : 'join the squad'}
          </h1>
          
          <p className="text-center font-bold text-gray-500 uppercase text-sm mb-8">
            Stay anonymous. Stay safe.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold uppercase mb-2">Secret Code (Email/Phone)</label>
              <input 
                type="text" 
                className="w-full p-3 border-4 border-black font-bold uppercase focus:outline-none focus:ring-4 focus:ring-yellow-400 bg-gray-50"
                placeholder="NOT-REAL-DATA"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold uppercase mb-2">Password</label>
              <input 
                type="password" 
                className="w-full p-3 border-4 border-black font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400 bg-gray-50"
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className="w-full btn-comic btn-comic-red py-4 text-xl">
              {isLogin ? 'authenticate' : 'generate identity'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t-4 border-dashed border-gray-300 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-bold uppercase hover-underline"
            >
              {isLogin ? "don't have an id? create one" : "already a ghost? login"}
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Auth;
