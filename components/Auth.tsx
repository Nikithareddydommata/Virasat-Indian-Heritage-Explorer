
import React, { useState } from 'react';

interface AuthProps {
  onLogin: (name: string, email: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, logic for authentication would be here
    onLogin(name || 'Heritage Explorer', email);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-900 text-stone-50 px-8 py-12 justify-center">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-serif-heritage text-orange-400 mb-2 tracking-widest">VIRASAT</h1>
        <p className="text-stone-400 text-sm">Rediscover the Soul of India</p>
      </div>

      <div className="bg-stone-800/50 p-8 rounded-3xl border border-stone-700 backdrop-blur-lg">
        <h2 className="text-2xl font-semibold mb-6 text-center">{isLogin ? 'Welcome Back' : 'Join the Journey'}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="text-xs font-medium text-stone-500 block mb-1">NAME</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-stone-700/50 border border-stone-600 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="Enter your name"
                required
              />
            </div>
          )}
          <div>
            <label className="text-xs font-medium text-stone-500 block mb-1">EMAIL ADDRESS</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-stone-700/50 border border-stone-600 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="heritage@explorer.com"
              required
            />
          </div>
          <div>
            <label className="text-xs font-medium text-stone-500 block mb-1">PASSWORD</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-stone-700/50 border border-stone-600 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-900/20 transition-all active:scale-95 mt-4"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-stone-400">
          <p>
            {isLogin ? "Don't have an account?" : "Already a member?"}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-orange-400 font-semibold underline underline-offset-4"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
