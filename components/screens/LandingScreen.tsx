'use client';

import    { useAppNavigation } from '@/app/page';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { useSession } from 'next-auth/react';

export default function LandingScreen() {
  const { navigateTo } = useAppNavigation();
  const { status } = useSession();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary flex flex-col">
      {/* Header */}
      <header className="px-4 py-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-accent-foreground font-bold text-lg">
            C
          </div>
          <h1 className="text-2xl font-bold text-foreground">CurrencyHub</h1>
        </div>
        <div className="flex gap-3">
          {status === 'authenticated' ? (
            <Button 
              onClick={() => navigateTo('home')}
              className="text-sm"
            >
              Go to Dashboard
            </Button>
          ) : (
            <>
              <Button 
                variant="outline" 
                onClick={() => navigateTo('auth-signin')}
                className="text-sm"
              >
                Sign In
              </Button>
              <Button 
                onClick={() => navigateTo('auth-signup')}
                className="text-sm"
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 max-w-7xl mx-auto w-full">
        <div className="text-center space-y-8 max-w-2xl">
          {/* Main Heading */}
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
              Exchange currencies with fellow students
            </h2>
            <p className="text-xl text-muted-foreground text-balance">
              Fast, fair, cashless. No hidden fees, no platform custody, no complications.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              className="px-8 py-3 text-base"
              onClick={() => navigateTo('auth-signup')}
            >
              Sign up with university email
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="px-8 py-3 text-base bg-transparent"
              onClick={() => navigateTo('home')}
            >
              Browse Offers
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <span>University-verified</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <span>No cash</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
              <span>No platform custody</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="px-4 py-16 max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Safe & Secure',
              description: 'Only verified university students can join. All exchanges require mutual confirmation.',
            },
            {
              title: 'Cashless Only',
              description: 'Settle exchanges via mobile money or bank transfer. No physical cash, zero risk.',
            },
            {
              title: 'Trust-First Design',
              description: 'User ratings, completed exchanges, and verified profiles build trust gradually.',
            },
          ].map((feature, i) => (
            <div 
              key={i}
              className="rounded-2xl bg-card border border-border p-6 space-y-3"
            >
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-4 text-center text-sm text-muted-foreground">
        <p>© 2026 CurrencyHub. A peer-to-peer student currency exchange platform.</p>
      </footer>
    </div>
  );
}
