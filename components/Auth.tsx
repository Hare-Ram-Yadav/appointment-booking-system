import React, { useState } from 'react';
import { User, Role } from '../types';
import { Video, Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
  users: User[];
  onRegister: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin, users, onRegister }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Invalid email or password');
      }
    } else {
      if (!email || !password || !name) {
        setError('All fields are required');
        return;
      }
      if (users.find(u => u.email === email)) {
        setError('User already exists');
        return;
      }
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        password,
        name,
        role: 'PATIENT',
      };
      onRegister(newUser);
    }
  };

  const fillCredentials = (role: Role) => {
    if (role === 'ADMIN') {
      setEmail('admin@edoc.com');
      setPassword('123');
    } else if (role === 'DOCTOR') {
      setEmail('doctor@edoc.com');
      setPassword('123');
    } else {
      setEmail('patient@edoc.com');
      setPassword('123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-primary p-8 text-center">
          <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <Video className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Welcome to MediConnect</h2>
          <p className="text-blue-100 mt-2">Your complete healthcare solution</p>
        </div>

        <div className="p-8">
          <div className="flex justify-center space-x-4 mb-6">
             <button onClick={() => setIsLogin(true)} className={`pb-2 text-sm font-semibold transition-colors ${isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-400'}`}>Login</button>
             <button onClick={() => setIsLogin(false)} className={`pb-2 text-sm font-semibold transition-colors ${!isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-400'}`}>Register Patient</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <UserIcon className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-gray-50"
                />
              </div>
            )}
            
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-gray-50"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-gray-50"
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</p>}

            <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-all flex items-center justify-center space-x-2">
              <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {isLogin && (
            <div className="mt-8">
              <p className="text-center text-xs text-gray-400 mb-3">Quick Fill (Demo Only)</p>
              <div className="flex justify-center space-x-2">
                <button onClick={() => fillCredentials('ADMIN')} className="px-3 py-1 bg-gray-100 rounded text-xs hover:bg-gray-200 text-gray-600">Admin</button>
                <button onClick={() => fillCredentials('DOCTOR')} className="px-3 py-1 bg-gray-100 rounded text-xs hover:bg-gray-200 text-gray-600">Doctor</button>
                <button onClick={() => fillCredentials('PATIENT')} className="px-3 py-1 bg-gray-100 rounded text-xs hover:bg-gray-200 text-gray-600">Patient</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
