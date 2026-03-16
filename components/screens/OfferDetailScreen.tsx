'use client';

import { useAppNavigation } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, AlertCircle, Shield, Star, CheckCircle2 } from 'lucide-react';

interface OfferDetailScreenProps {
  offer?: any;
}

export default function OfferDetailScreen({ offer }: OfferDetailScreenProps) {
  const { navigateTo } = useAppNavigation();

  if (!offer) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No offer selected</p>
          <Button 
            onClick={() => navigateTo('home')}
            className="mt-4"
          >
            Back to Offers
          </Button>
        </Card>
      </div>
    );
  }

  const handleAccept = () => {
    navigateTo('chat', { offer });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigateTo('home')}
            className="p-0 h-auto"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold text-foreground">Exchange Details</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Warning Banner */}
            <Card className="p-4 bg-destructive/10 border border-destructive/20 flex gap-3">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="text-sm space-y-1">
                <p className="font-medium text-destructive">Only proceed if you trust the counterparty</p>
                <p className="text-destructive/80">
                  Verify their rating and completed exchanges. Exchange outside the app at your own risk.
                </p>
              </div>
            </Card>

            {/* Exchange Overview */}
            <Card className="p-8 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Exchange Rate</p>
                <p className="text-5xl font-bold text-foreground">
                  1 {offer.offering}
                </p>
                <p className="text-3xl text-muted-foreground mt-2">
                  = {offer.rate} {offer.requesting}
                </p>
              </div>

              <div className="border-t border-border pt-6 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">You Receive</p>
                  <p className="text-3xl font-bold text-foreground">
                    {offer.amount}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{offer.offering}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">You Send</p>
                  <p className="text-3xl font-bold text-accent">
                    {(offer.amount * offer.rate).toFixed(0)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{offer.requesting}</p>
                </div>
              </div>
            </Card>

            {/* Payment Method */}
            <Card className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground text-lg">Payment Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Method</p>
                  <p className="text-lg font-medium text-foreground">{offer.method}</p>
                </div>
              </div>
            </Card>

            {/* Exchange Process */}
            <Card className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground text-lg flex items-center gap-2">
                <Shield className="w-5 h-5" />
                How It Works
              </h3>
              <div className="space-y-4">
                {[
                  { step: 1, title: 'You Initiate', desc: 'Confirm you want to exchange and start a conversation' },
                  { step: 2, title: 'Agree Terms', desc: 'Confirm the exact amount and rate with the counterparty' },
                  { step: 3, title: 'Exchange Externally', desc: 'Send and receive funds via your chosen payment method' },
                  { step: 4, title: 'Confirm in App', desc: 'Mark exchange complete when both parties have received funds' },
                  { step: 5, title: 'Rate Each Other', desc: 'Leave feedback to build trust in the community' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">
                        {item.step}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar - User Info & CTA */}
          <div className="space-y-6">
            {/* User Card */}
            <Card className="p-6 space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-3 flex items-center justify-center text-2xl">
                  👤
                </div>
                <h3 className="text-lg font-semibold text-foreground flex items-center justify-center gap-2">
                  {offer.user.name}
                  {offer.user.verified && (
                    <span className="inline-block w-5 h-5 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs">
                      ✓
                    </span>
                  )}
                </h3>
                <p className="text-sm text-muted-foreground">University Verified</p>
              </div>

              <div className="border-t border-border pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-semibold text-foreground">{offer.user.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Exchanges</span>
                  <span className="font-semibold text-foreground">{offer.completedExchanges}</span>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="space-y-2 pt-4 border-t border-border">
                {[
                  'Verified Student',
                  'Phone Verified',
                  'Multiple Exchanges',
                ].map((indicator) => (
                  <div key={indicator} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                    <span>{indicator}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* CTA Button */}
            <Button 
              onClick={handleAccept}
              className="w-full h-12 text-base"
            >
              Accept Exchange
            </Button>

            {/* Additional Info */}
            <Card className="p-4 bg-secondary/50 space-y-3">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Before You Proceed
              </p>
              <ul className="text-xs text-muted-foreground space-y-2">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Never share sensitive banking details in the chat</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Use official payment apps for transfers</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Confirm receipt before marking complete</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
