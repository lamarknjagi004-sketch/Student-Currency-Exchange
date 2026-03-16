'use client';

import { useState } from 'react';
import { useAppNavigation } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import { signIn } from 'next-auth/react';

interface AuthScreenProps {
  mode: 'signup' | 'signin';
}

export default function AuthScreen({ mode }: AuthScreenProps) {
  const { navigateTo } = useAppNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [studentId, setStudentId] = useState<File | null>(null);
  const [step, setStep] = useState<'email' | 'password' | 'student-id'>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleNext = async () => {
    setError('');
    if (step === 'email') {
      if (email.includes('@uni.ac') || email.includes('@student.') || email.includes('@')) {
        setStep('password');
      } else {
        setError('Please use a valid email address');
      }
    } else if (step === 'password') {
      if (mode === 'signup') {
        if (password !== confirmPassword) {
          setError('Passwords do not match');
          return;
        }
        setStep('student-id');
      } else {
        await handleAuth();
      }
    } else if (step === 'student-id' && mode === 'signup') {
      await handleAuth();
    }
  };

  const handleAuth = async () => {
    setLoading(true);
    setError('');
    try {
      if (mode === 'signup') {
        const res = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: email.split('@')[0],
            email,
            password
          })
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || 'Registration failed');
        }
      }

      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        throw new Error('Invalid email or password');
      }

      // Force page reload so NextAuth session propagates to all components
      window.location.href = '/';
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary flex flex-col">
      {/* Header */}
      <header className="px-4 py-6 flex items-center gap-4 max-w-md mx-auto w-full">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigateTo('landing')}
          className="p-0 h-auto"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">
            C
          </div>
          <span className="font-semibold text-foreground">CurrencyHub</span>
        </div>
      </header>

      {/* Auth Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md space-y-6 p-8 border border-border">
          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">
              {mode === 'signup' ? 'Create Account' : 'Sign In'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {mode === 'signup'
                ? 'Join the student exchange marketplace'
                : 'Welcome back to CurrencyHub'}
            </p>
            {error && (
              <div className="p-3 rounded bg-destructive/10 text-destructive text-sm font-medium border border-destructive/20">
                {error}
              </div>
            )}
          </div>

          {/* Email Step */}
          {step === 'email' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">University Email</label>
                <Input
                  type="email"
                  placeholder="you@university.ac"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="bg-secondary/50 border border-border rounded-lg p-3 flex gap-2 text-xs text-muted-foreground">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Use your official university email address</span>
              </div>
              <Button
                onClick={handleNext}
                disabled={!email.includes('@')}
                className="w-full h-11"
              >
                Continue
              </Button>
            </div>
          )}

          {/* Password Step */}
          {step === 'password' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11"
                />
              </div>
              {mode === 'signup' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Confirm Password</label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-11"
                  />
                </div>
              )}
              <Button
                onClick={handleNext}
                disabled={!password || (mode === 'signup' && password !== confirmPassword)}
                className="w-full h-11"
              >
                {mode === 'signup' ? 'Next' : 'Sign In'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setStep('email')}
                className="w-full h-11"
              >
                Back
              </Button>
            </div>
          )}

          {/* Student ID Step */}
          {step === 'student-id' && mode === 'signup' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Upload Student ID</label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center space-y-3 cursor-pointer hover:bg-secondary/30 transition">
                  <div className="text-3xl">📋</div>
                  <p className="text-sm text-muted-foreground">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG, PDF up to 10MB
                  </p>
                  <Input
                    type="file"
                    onChange={(e) => setStudentId(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </div>
                {studentId && (
                  <p className="text-sm text-accent font-medium">
                    ✓ {studentId.name} uploaded
                  </p>
                )}
              </div>
              <Button
                onClick={handleNext}
                disabled={!studentId}
                className="w-full h-11"
              >
                Create Account
              </Button>
              <Button
                variant="outline"
                onClick={() => setStep('password')}
                className="w-full h-11"
              >
                Back
              </Button>
            </div>
          )}

          {/* Toggle Mode Link */}
          <div className="text-center text-sm text-muted-foreground">
            {mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <button
                  onClick={() => navigateTo('auth-signin')}
                  className="text-accent font-medium hover:underline"
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                Don't have an account?{' '}
                <button
                  onClick={() => navigateTo('auth-signup')}
                  className="text-accent font-medium hover:underline"
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
