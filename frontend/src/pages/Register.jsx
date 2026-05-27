import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { User, Mail, Lock, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';

const Register = () => {
  const { register, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const validateForm = () => {
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setValidationError('All fields are required.');
      return false;
    }
    if (name.trim().length < 2) {
      setValidationError('Name must be at least 2 characters long.');
      return false;
    }
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      setValidationError('Please enter a valid email address.');
      return false;
    }
    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters long.');
      return false;
    }
    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return false;
    }
    return true;
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!validateForm()) return;

    setIsSubmitting(true);
    const result = await register(name.trim(), email.trim(), password);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 bg-cover bg-center px-4 relative overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(circle at 10% 20%, rgba(22, 28, 42, 1) 0%, rgba(11, 15, 25, 1) 90.1%)`,
      }}
    >
      {/* Decorative neon ambient blur shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-brand-505/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      {/* Register Card Container */}
      <div className="w-full max-w-md z-10 py-6">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-brand-505 flex items-center justify-center text-white shadow-xl shadow-brand-505/20 mb-3">
            <CheckCircle size={26} strokeWidth={2.5} />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            Join Taskify
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Start structuring your workflow with ease
          </p>
        </div>

        {/* Card Body (Glassmorphism) */}
        <div className="glass-card p-8 rounded-2xl shadow-2xl border border-white/5 space-y-5">
          
          <div>
            <h3 className="text-lg font-bold text-white">Create Account</h3>
            <p className="text-xs text-gray-400 mt-1">Fill in details to set up your workspace</p>
          </div>

          {/* Validation Alert */}
          {validationError && (
            <div className="flex items-center gap-2 p-3 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg">
              <AlertCircle size={15} />
              <span>{validationError}</span>
            </div>
          )}

          <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
            
            {/* Name Field */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Alex Mercer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-4 py-2 bg-dark-bg/60 border border-dark-border text-white text-sm rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all placeholder:text-gray-500"
                />
                <User size={16} className="absolute left-3.5 top-3 text-gray-500" />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="e.g. alex@workspace.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-4 py-2 bg-dark-bg/60 border border-dark-border text-white text-sm rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all placeholder:text-gray-500"
                />
                <Mail size={16} className="absolute left-3.5 top-3 text-gray-500" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-10 py-2 bg-dark-bg/60 border border-dark-border text-white text-sm rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all placeholder:text-gray-500"
                />
                <Lock size={16} className="absolute left-3.5 top-3 text-gray-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute right-3.5 top-2.5 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-4 py-2 bg-dark-bg/60 border border-dark-border text-white text-sm rounded-xl focus:outline-none focus:border-brand-505 focus:ring-2 focus:ring-brand-505/20 transition-all placeholder:text-gray-500"
                />
                <Lock size={16} className="absolute left-3.5 top-3 text-gray-500" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 bg-brand-505 text-white font-semibold rounded-xl hover:bg-brand-600 transition-colors shadow-lg shadow-brand-505/25 flex items-center justify-center gap-2 mt-3 text-sm"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  <span>Registering...</span>
                </>
              ) : (
                <span>Register</span>
              )}
            </button>

          </form>

          {/* Form Switch Link */}
          <div className="text-center pt-2 border-t border-dark-border/40">
            <span className="text-xs text-gray-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-brand-400 hover:text-brand-300 transition-colors"
              >
                Sign In
              </Link>
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Register;
