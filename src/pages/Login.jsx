import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Lock, User, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import AlertMessage from '../components/ui/AlertMessage';

const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .min(3, 'Username must be at least 3 characters'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = async (data) => {
    setServerError('');
    try {
      const response = await api.post('/login/', {
        username: data.username,
        password: data.password,
      });

      const { id, username, user_profile_image, group, message, access_token_exp } = response.data;

      console.log('--- TOKEN EXPIRATION INFO ---');
      console.log('Raw access_token_exp:', access_token_exp);
      if (access_token_exp) {
        // Checking if it might be a timestamp (seconds) and format it to local time
        const expDate = new Date(access_token_exp * 1000);
        console.log('Readable Expiration Date:', expDate.toLocaleString());
      }
      console.log('-----------------------------');

      login({
        id,
        username,
        user_profile_image,
        group,
        message,
        access_token_exp,
      });

      navigate('/', { replace: true });
    } catch (err) {
      console.error('Backend Error Response:', err.response?.data);
      if (err.response) {
        setServerError(err.response.data?.message || err.response.data?.detail || 'Invalid credentials. Please try again.');
      } else if (err.request) {
        setServerError('Unable to reach the server. Please check your connection.');
      } else {
        setServerError('An unexpected error occurred. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] overflow-hidden relative selection:bg-indigo-500/30">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[140px] mix-blend-screen animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/20 rounded-full blur-[140px] mix-blend-screen pointer-events-none" />
      <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md p-8 relative z-10">
        <div className="bg-slate-900/50 backdrop-blur-2xl border border-slate-700/50 rounded-[2rem] shadow-2xl overflow-hidden relative transition-all duration-500 hover:border-slate-600/50 hover:shadow-indigo-500/10">
          
          {/* Subtle top highlight */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

          <div className="p-10">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/10 text-indigo-400 mb-6 border border-indigo-500/20 shadow-inner transform transition-transform hover:scale-105 hover:rotate-3 duration-300">
                <LogIn size={32} strokeWidth={2} />
              </div>
              <h1 className="text-3xl font-bold text-white tracking-tight mb-2 font-['Inter',sans-serif]">Welcome Back</h1>
              <p className="text-slate-400 text-sm">Sign in to access your secure dashboard</p>
            </div>

            {/* Server Error Alert */}
            <AlertMessage message={serverError} />

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              
              {/* Username Field */}
              <div className="space-y-2">
                <label htmlFor="username" className="block text-sm font-medium text-slate-300 ml-1">
                  Username
                </label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  autoComplete="username"
                  icon={User}
                  error={errors.username}
                  {...register('username')}
                />
                {errors.username && (
                  <p className="text-sm text-red-400 mt-1 ml-1 animate-in fade-in">{errors.username.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between ml-1 mr-1">
                  <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    icon={Lock}
                    error={errors.password}
                    className="pr-12"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-300 transition-colors focus:outline-none focus-visible:text-indigo-400"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-400 mt-1 ml-1 animate-in fade-in">{errors.password.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                isLoading={isSubmitting} 
                loadingText="Signing in..."
                className="mt-8"
              >
                Sign In
              </Button>
            </form>
          </div>
          
          {/* Footer Info */}
          <div className="px-10 py-5 bg-slate-900/60 border-t border-slate-700/50 text-center backdrop-blur-sm">
            <p className="text-xs text-slate-500 font-medium tracking-wide">
              Secured with HTTP-only cookies
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
