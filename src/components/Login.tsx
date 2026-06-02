import { useState, useEffect } from 'react';
import { Package, Mail, Apple, Eye, EyeOff, Sparkles, ArrowLeft, User, Lock, CheckCircle } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsLogin(!isLogin);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 800);
  };

  const handleSocialLogin = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Dynamic Gradient Orbs */}
        <div 
          className={`absolute w-[600px] h-[600px] rounded-full blur-3xl transition-all duration-1000 ease-out ${
            isLogin 
              ? '-top-40 -left-40 bg-amber-500/30' 
              : 'top-1/4 -left-20 bg-orange-500/25'
          }`}
        />
        <div 
          className={`absolute w-[500px] h-[500px] rounded-full blur-3xl transition-all duration-1000 ease-out ${
            isLogin 
              ? 'top-1/3 -right-20 bg-orange-500/20' 
              : '-bottom-40 -right-40 bg-amber-500/30'
          }`}
        />
        <div 
          className={`absolute w-[600px] h-[600px] rounded-full blur-3xl transition-all duration-1000 ease-out ${
            isLogin 
              ? '-bottom-20 left-1/3 bg-amber-600/20' 
              : 'top-1/2 right-1/4 bg-orange-600/20'
          }`}
        />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particle ${5 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Main Container */}
      <div className="w-full flex relative z-10">
        
        {/* Left Panel - Branding (Sign In) / Welcome (Sign Up) */}
        <div className="hidden lg:block w-1/2 relative">
          {/* Sign In Branding */}
          <div 
            className={`absolute inset-0 flex flex-col justify-center px-16 transition-all duration-700 ease-out ${
              isLogin && !isTransitioning 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-20 pointer-events-none'
            }`}
          >
            {/* Logo */}
            <div className="flex items-center gap-4 mb-12">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30 relative overflow-hidden">
                  <Package size={32} className="text-white relative z-10" />
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
                <div className="absolute -inset-2 bg-amber-500/30 rounded-3xl blur-xl animate-pulse" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">SupplyTrack</h1>
                <p className="text-amber-400/80 text-sm tracking-wider">INVENTORY MANAGEMENT</p>
              </div>
            </div>

            {/* Main Headline */}
            <div>
              <h2 className="text-5xl font-bold text-white leading-tight mb-6">
                <span className="block">Smart Inventory</span>
                <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
                  Management
                </span>
                <span className="block">for Teams</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-md leading-relaxed">
                Track, manage, and optimize your office supplies with real-time insights and seamless team collaboration.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              {[
                { value: '500+', label: 'Items Tracked' },
                { value: '50+', label: 'Active Teams' },
                { value: '99%', label: 'Uptime' },
              ].map((stat, i) => (
                <div key={i} className="group">
                  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-5 hover:border-amber-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10">
                    <p className="text-3xl font-bold text-white group-hover:text-amber-400 transition-colors">{stat.value}</p>
                    <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Badge */}
            <div className="absolute top-20 right-20">
              <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 backdrop-blur-sm border border-amber-500/30 rounded-full px-4 py-2 flex items-center gap-2">
                <Sparkles size={16} className="text-amber-400" />
                <span className="text-amber-300 text-sm font-medium">Trusted by 1000+ teams</span>
              </div>
            </div>
          </div>

          {/* Sign Up Welcome */}
          <div 
            className={`absolute inset-0 flex flex-col justify-center px-16 transition-all duration-700 ease-out ${
              !isLogin && !isTransitioning 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-20 pointer-events-none'
            }`}
          >
            {/* Back Button */}
            <button 
              onClick={handleToggle}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group w-fit"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span>Back to Sign In</span>
            </button>

            {/* Welcome Content */}
            <div className="mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30 mb-6">
                <User size={40} className="text-white" />
              </div>
              <h2 className="text-5xl font-bold text-white leading-tight mb-4">
                <span className="block">Join the</span>
                <span className="block bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                  Community
                </span>
              </h2>
              <p className="text-slate-400 text-lg max-w-md leading-relaxed">
                Create your account and start managing your inventory like a pro. Free forever for small teams.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                { icon: CheckCircle, text: 'Unlimited inventory items' },
                { icon: CheckCircle, text: 'Team collaboration tools' },
                { icon: CheckCircle, text: 'Real-time stock alerts' },
                { icon: CheckCircle, text: 'Export & reporting features' },
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors">
                    <benefit.icon size={20} className="text-emerald-400" />
                  </div>
                  <span className="text-slate-300 text-lg">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-12 p-6 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-4xl font-bold text-white">2,500+</p>
                  <p className="text-slate-500">Active Users</p>
                </div>
                <div className="h-12 w-px bg-slate-700" />
                <div>
                  <p className="text-4xl font-bold text-white">150K+</p>
                  <p className="text-slate-500">Items Tracked</p>
                </div>
                <div className="h-12 w-px bg-slate-700" />
                <div>
                  <p className="text-4xl font-bold text-white">4.9</p>
                  <p className="text-slate-500">User Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Forms */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
          
          {/* Sign In Form */}
          <div 
            className={`w-full max-w-md absolute transition-all duration-700 ease-out ${
              isLogin && !isTransitioning 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-20 pointer-events-none'
            }`}
          >
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Package size={24} className="text-white" />
              </div>
              <span className="text-2xl font-bold text-white">SupplyTrack</span>
            </div>

            {/* Header */}
            <div className="text-center lg:text-left mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
              <p className="text-slate-400">Sign in to access your inventory</p>
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-3 mb-6">
              <button
                onClick={() => handleSocialLogin('Google')}
                disabled={isLoading}
                className="group w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-xl text-white font-medium transition-all duration-300 disabled:opacity-50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.57-3.57C17.45 1.19 14.97 0 12 0 7.7 0 3.99 2.53 2.18 6.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <button
                onClick={() => handleSocialLogin('Apple')}
                disabled={isLoading}
                className="group w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-900 font-medium transition-all duration-300 disabled:opacity-50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Apple size={20} />
                Continue with Apple
              </button>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-slate-950 text-slate-500">or continue with email</span>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-900/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all duration-300"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-11 pr-12 py-3.5 bg-slate-900/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all duration-300"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" className="peer sr-only" />
                    <div className="w-5 h-5 border-2 border-slate-700 rounded-md peer-checked:bg-amber-500 peer-checked:border-amber-500 transition-all duration-200" />
                    <svg className="absolute top-1 left-1 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">Remember me</span>
                </label>
                <button type="button" className="text-sm text-amber-500 hover:text-amber-400 font-medium transition-colors">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Processing...
                    </>
                  ) : 'Sign In'}
                </span>
              </button>
            </form>

            {/* Toggle to Sign Up */}
            <p className="mt-8 text-center text-slate-400">
              Don't have an account?
              <button
                onClick={handleToggle}
                className="ml-2 text-amber-500 hover:text-amber-400 font-semibold transition-colors"
              >
                Sign up
              </button>
            </p>
          </div>

          {/* Sign Up Form */}
          <div 
            className={`w-full max-w-md absolute transition-all duration-700 ease-out ${
              !isLogin && !isTransitioning 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-20 pointer-events-none'
            }`}
          >
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Package size={24} className="text-white" />
              </div>
              <span className="text-2xl font-bold text-white">SupplyTrack</span>
            </div>

            {/* Header */}
            <div className="text-center lg:text-left mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Create account</h2>
              <p className="text-slate-400">Get started with your free account</p>
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-3 mb-6">
              <button
                onClick={() => handleSocialLogin('Google')}
                disabled={isLoading}
                className="group w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-xl text-white font-medium transition-all duration-300 disabled:opacity-50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.57-3.57C17.45 1.19 14.97 0 12 0 7.7 0 3.99 2.53 2.18 6.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <button
                onClick={() => handleSocialLogin('Apple')}
                disabled={isLoading}
                className="group w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-900 font-medium transition-all duration-300 disabled:opacity-50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Apple size={20} />
                Continue with Apple
              </button>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-slate-950 text-slate-500">or continue with email</span>
              </div>
            </div>

            {/* Sign Up Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors" size={18} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-900/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-900/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all duration-300"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    className="w-full pl-11 pr-12 py-3.5 bg-slate-900/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all duration-300"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Processing...
                    </>
                  ) : 'Create Account'}
                </span>
              </button>
            </form>

            {/* Toggle to Sign In */}
            <p className="mt-8 text-center text-slate-400">
              Already have an account?
              <button
                onClick={handleToggle}
                className="ml-2 text-orange-500 hover:text-orange-400 font-semibold transition-colors"
              >
                Sign in
              </button>
            </p>

            {/* Terms */}
            <p className="mt-6 text-center text-xs text-slate-600">
              By continuing, you agree to our{' '}
              <button className="text-slate-500 hover:text-orange-500 transition-colors">Terms of Service</button>
              {' '}and{' '}
              <button className="text-slate-500 hover:text-orange-500 transition-colors">Privacy Policy</button>
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes particle {
          0% { transform: translateY(100vh) scale(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) scale(1); opacity: 0; }
        }
      `}</style>
    </div>
  );
}