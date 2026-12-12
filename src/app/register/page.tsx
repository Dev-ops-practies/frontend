'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import api from '@/lib/api';
import AuthField from '@/components/AuthField';
import { setAuth } from '@/lib/auth';
import { registerSchema, RegisterData } from '@/lib/validations';
import { AuthResponse, ApiError } from '@/types';

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterData) => {
    try {
      setIsLoading(true);
      setError('');

      const response = await api.post<AuthResponse>('/auth/register', data);
      
      setAuth(response.data.token, response.data.user);
      router.push('/dashboard');
    } catch (err: any) {
      const apiError = err.response?.data as ApiError;
      setError(apiError?.error || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{' '}
            <Link
              href="/login"
              className="font-medium text-primary-600 hover:text-primary-500"
            >
              sign in to your existing account
            </Link>
          </p>
        </div>
        
        <div className="card p-8">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <AuthField
              label="Full name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              registration={register('name')}
              error={errors.name?.message}
            />

            <AuthField
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              registration={register('email')}
              error={errors.email?.message}
            />

            <AuthField
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a password"
              registration={register('password')}
              error={errors.password?.message}
            />

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary btn-lg w-full"
              >
                {isLoading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}