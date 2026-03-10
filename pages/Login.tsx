import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Lock, User, Globe } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password);
    if (!success) {
        setError('Credenciais inválidas. Tente novamente.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-esf-50 to-esf-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/50">
        
        {/* Header Visual */}
        <div className="bg-esf-800 p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="inline-flex bg-white/10 p-5 rounded-2xl mb-4 backdrop-blur-sm border border-white/20 shadow-inner">
                <Globe className="text-white" size={48} />
            </div>
            <h1 className="text-3xl font-bold text-white mb-1 tracking-tight">Portal ESF</h1>
            <p className="text-esf-200 font-light text-sm">Núcleo Limeira</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="text-center mb-2">
              <h2 className="text-xl font-bold text-gray-800">Acesso Restrito</h2>
              <p className="text-sm text-gray-500">Entre com seu perfil de gerenciamento</p>
          </div>

          {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center border border-red-100">
                  {error}
              </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">Email</label>
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-gray-400 group-focus-within:text-esf-600 transition-colors" />
                </div>
                <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-esf-500 focus:bg-white focus:border-transparent outline-none transition-all"
                    placeholder="seu@email.com"
                    required
                />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1">Senha</label>
             <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className="text-gray-400 group-focus-within:text-esf-600 transition-colors" />
                </div>
                <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-esf-500 focus:bg-white focus:border-transparent outline-none transition-all"
                    placeholder="••••••••"
                    required
                />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-esf-600 hover:bg-esf-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-esf-200 hover:shadow-esf-300 transform hover:-translate-y-0.5"
          >
            Entrar no Sistema
          </button>
          
          <div className="text-center pt-4">
              <a href="#" className="text-xs text-esf-600 hover:underline font-medium">Esqueceu sua senha?</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;