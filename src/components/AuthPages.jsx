import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Briefcase, ArrowRight, Phone } from 'lucide-react';

const AuthPages = () => {
  const [currentPage, setCurrentPage] = useState('login'); // 'login' or 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = () => {
    console.log('Login submitted:', loginData);
    alert('Login successful!');
  };

  const handleSignupSubmit = () => {
    console.log('Signup submitted:', signupData);
    alert('Signup successful!');
  };

  // Google Icon SVG
  const GoogleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );

  // LinkedIn Icon SVG
  const LinkedInIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );

  if (currentPage === 'login') {
    return (
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white p-4">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10"
               style={{ background: 'linear-gradient(135deg, #C02C2A 0%, #A01E20 50%, #730F11 100%)' }}></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10"
               style={{ background: 'linear-gradient(135deg, #730F11 0%, #A01E20 50%, #C02C2A 100%)' }}></div>
        </div>

        {/* Main Container */}
        <div className="relative w-full max-w-6xl flex rounded-3xl shadow-2xl overflow-hidden bg-white">
          
          {/* Left Side - Branding */}
          <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
               style={{ background: 'linear-gradient(135deg, #C02C2A 0%, #A01E20 50%, #730F11 100%)' }}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-20 left-20 w-40 h-40 border-2 border-white rounded-full"></div>
              <div className="absolute bottom-20 right-20 w-60 h-60 border-2 border-white rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white rounded-full"></div>
            </div>
            
            <div className="relative z-10 flex flex-col justify-center p-12 text-white">
              <Briefcase className="w-16 h-16 mb-6" strokeWidth={1.5} />
              <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>
              <p className="text-lg opacity-90 mb-8">
                Sign in to explore thousands of opportunities and take the next step in your career journey.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Access thousands of job listings</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Connect with top employers</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Track your applications</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full lg:w-1/2 bg-white p-8 lg:p-12 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              <div className="lg:hidden flex justify-center mb-6">
                <Briefcase className="w-12 h-12" style={{ color: '#C02C2A' }} strokeWidth={2} />
              </div>

              <h2 className="text-3xl font-bold mb-2" style={{ color: '#000000' }}>
                Welcome Back
              </h2>
              <p className="mb-6" style={{ color: '#282828' }}>
                Enter your credentials to access your account
              </p>

              <div className="space-y-4">
                <div className="relative">
                  <label className="block text-sm font-medium mb-2" style={{ color: '#282828' }}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" 
                          style={{ color: '#CCCCCC' }} />
                    <input
                      type="email"
                      name="email"
                      value={loginData.email}
                      onChange={handleLoginChange}
                      className="w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none transition-all"
                      style={{ borderColor: '#F8F8F8' }}
                      onFocus={(e) => e.target.style.borderColor = '#C02C2A'}
                      onBlur={(e) => e.target.style.borderColor = '#F8F8F8'}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium mb-2" style={{ color: '#282828' }}>
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" 
                          style={{ color: '#CCCCCC' }} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={loginData.password}
                      onChange={handleLoginChange}
                      className="w-full pl-12 pr-12 py-3 border-2 rounded-xl focus:outline-none transition-all"
                      style={{ borderColor: '#F8F8F8' }}
                      onFocus={(e) => e.target.style.borderColor = '#C02C2A'}
                      onBlur={(e) => e.target.style.borderColor = '#F8F8F8'}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" style={{ color: '#CCCCCC' }} />
                      ) : (
                        <Eye className="w-5 h-5" style={{ color: '#CCCCCC' }} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm" style={{ color: '#282828' }}>Remember me</span>
                  </label>
                  <button 
                    onClick={() => alert('Forgot password functionality')}
                    className="text-sm font-medium hover:underline"
                    style={{ color: '#C02C2A' }}
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  onClick={handleLoginSubmit}
                  className="w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center space-x-2 transition-all transform hover:scale-105 hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #C02C2A 0%, #A01E20 50%, #730F11 100%)' }}
                >
                  <span>Log In</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <div className="text-center">
                  <span style={{ color: '#282828' }}>
                    Don't have an account?{' '}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage('signup')}
                    className="font-semibold hover:underline"
                    style={{ color: '#C02C2A' }}
                  >
                    Sign Up
                  </button>
                </div>
              </div>

              {/* Social Login Options */}
              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t" style={{ borderColor: '#F8F8F8' }}></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white" style={{ color: '#CCCCCC' }}>
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => alert('Google login')}
                    className="py-3 px-4 border-2 rounded-xl font-medium hover:bg-gray-50 transition-all flex items-center justify-center space-x-2"
                    style={{ borderColor: '#F8F8F8', color: '#282828' }}
                  >
                    <GoogleIcon />
                    <span>Google</span>
                  </button>
                  <button
                    onClick={() => alert('LinkedIn login')}
                    className="py-3 px-4 border-2 rounded-xl font-medium hover:bg-gray-50 transition-all flex items-center justify-center space-x-2"
                    style={{ borderColor: '#F8F8F8', color: '#282828' }}
                  >
                    <LinkedInIcon />
                    <span>LinkedIn</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Signup Page
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white p-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10"
             style={{ background: 'linear-gradient(135deg, #C02C2A 0%, #A01E20 50%, #730F11 100%)' }}></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10"
             style={{ background: 'linear-gradient(135deg, #730F11 0%, #A01E20 50%, #C02C2A 100%)' }}></div>
      </div>

      {/* Main Container */}
      <div className="relative w-full max-w-6xl flex rounded-3xl shadow-2xl overflow-hidden bg-white">
        
        {/* Left Side - Branding */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
             style={{ background: 'linear-gradient(135deg, #C02C2A 0%, #A01E20 50%, #730F11 100%)' }}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-40 h-40 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-20 right-20 w-60 h-60 border-2 border-white rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white rounded-full"></div>
          </div>
          
          <div className="relative z-10 flex flex-col justify-center p-12 text-white">
            <Briefcase className="w-16 h-16 mb-6" strokeWidth={1.5} />
            <h1 className="text-4xl font-bold mb-4">Start Your Journey</h1>
            <p className="text-lg opacity-90 mb-8">
              Create your account and unlock access to your dream job today.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Access thousands of job listings</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Connect with top employers</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Track your applications</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="w-full lg:w-1/2 bg-white p-6 lg:p-8 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <div className="lg:hidden flex justify-center mb-4">
              <Briefcase className="w-10 h-10" style={{ color: '#C02C2A' }} strokeWidth={2} />
            </div>

            <h2 className="text-2xl font-bold mb-1" style={{ color: '#000000' }}>
              Create Account
            </h2>
            <p className="mb-4 text-sm" style={{ color: '#282828' }}>
              Fill in your details to get started
            </p>
            <div className="space-y-3">
              <div className="relative">
                <label className="block text-xs font-medium mb-1" style={{ color: '#282828' }}>
                  Full Name
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
                        style={{ color: '#CCCCCC' }} />
                  <input
                    type="text"
                    name="Name"
                    value={signupData.name}
                    onChange={handleSignupChange}
                    className="w-full pl-10 pr-3 py-2 text-sm border-2 rounded-lg focus:outline-none transition-all"
                    style={{ borderColor: '#F8F8F8' }}
                    onFocus={(e) => e.target.style.borderColor = '#C02C2A'}
                    onBlur={(e) => e.target.style.borderColor = '#F8F8F8'}
                    placeholder="Jai Raj"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="relative">
                <label className="block text-xs font-medium mb-1" style={{ color: '#282828' }}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
                        style={{ color: '#CCCCCC' }} />
                  <input
                    type="email"
                    name="email"
                    value={signupData.email}
                    onChange={handleSignupChange}
                    className="w-full pl-10 pr-3 py-2 text-sm border-2 rounded-lg focus:outline-none transition-all"
                    style={{ borderColor: '#F8F8F8' }}
                    onFocus={(e) => e.target.style.borderColor = '#C02C2A'}
                    onBlur={(e) => e.target.style.borderColor = '#F8F8F8'}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-xs font-medium mb-1" style={{ color: '#282828' }}>
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
                        style={{ color: '#CCCCCC' }} />
                  <input
                    type="tel"
                    name="mobile"
                    value={signupData.mobile}
                    onChange={handleSignupChange}
                    className="w-full pl-10 pr-3 py-2 text-sm border-2 rounded-lg focus:outline-none transition-all"
                    style={{ borderColor: '#F8F8F8' }}
                    onFocus={(e) => e.target.style.borderColor = '#C02C2A'}
                    onBlur={(e) => e.target.style.borderColor = '#F8F8F8'}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-xs font-medium mb-1" style={{ color: '#282828' }}>
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
                        style={{ color: '#CCCCCC' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    className="w-full pl-10 pr-10 py-2 text-sm border-2 rounded-lg focus:outline-none transition-all"
                    style={{ borderColor: '#F8F8F8' }}
                    onFocus={(e) => e.target.style.borderColor = '#C02C2A'}
                    onBlur={(e) => e.target.style.borderColor = '#F8F8F8'}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" style={{ color: '#CCCCCC' }} />
                    ) : (
                      <Eye className="w-4 h-4" style={{ color: '#CCCCCC' }} />
                    )}
                  </button>
                </div>
              </div>

              <div className="relative">
                <label className="block text-xs font-medium mb-1" style={{ color: '#282828' }}>
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" 
                        style={{ color: '#CCCCCC' }} />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                    className="w-full pl-10 pr-10 py-2 text-sm border-2 rounded-lg focus:outline-none transition-all"
                    style={{ borderColor: '#F8F8F8' }}
                    onFocus={(e) => e.target.style.borderColor = '#C02C2A'}
                    onBlur={(e) => e.target.style.borderColor = '#F8F8F8'}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" style={{ color: '#CCCCCC' }} />
                    ) : (
                      <Eye className="w-4 h-4" style={{ color: '#CCCCCC' }} />
                    )}
                  </button>
                </div>
              </div>

              <button
                onClick={handleSignupSubmit}
                className="w-full py-2.5 rounded-lg text-white text-sm font-semibold flex items-center justify-center space-x-2 transition-all transform hover:scale-105 hover:shadow-lg"
                style={{ background: 'linear-gradient(135deg, #C02C2A 0%, #A01E20 50%, #730F11 100%)' }}
              >
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-sm">
                <span style={{ color: '#282828' }}>
                  Already have an account?{' '}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentPage('login')}
                  className="font-semibold hover:underline"
                  style={{ color: '#C02C2A' }}
                >
                  Sign In
                </button>
              </div>
            </div>

            {/* Social Login Options */}
            <div className="mt-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t" style={{ borderColor: '#F8F8F8' }}></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-white" style={{ color: '#CCCCCC' }}>
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  onClick={() => alert('Google signup')}
                  className="py-2 px-3 border-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all flex items-center justify-center space-x-2"
                  style={{ borderColor: '#F8F8F8', color: '#282828' }}
                >
                  <GoogleIcon />
                  <span>Google</span>
                </button>
                <button
                  onClick={() => alert('LinkedIn signup')}
                  className="py-2 px-3 border-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all flex items-center justify-center space-x-2"
                  style={{ borderColor: '#F8F8F8', color: '#282828' }}
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPages;