'use client';

import { useState } from 'react';
import { useAppNavigation } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useSession } from 'next-auth/react';

export default function CreateOfferScreen() {
  const { navigateTo } = useAppNavigation();
  const { status } = useSession();
  const [currencyHave, setCurrencyHave] = useState('');
  const [currencyWant, setCurrencyWant] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('');

  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'INR', 'SGD', 'HKD'];
  const methods = ['Bank Transfer', 'M-Pesa', 'PayPal', 'Wise Transfer', 'Mobile Money'];

  const [loading, setLoading] = useState(false);

  const handleCreateOffer = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/offers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'SELL', // Defaulting to SELL for now based on the UI flow
          offering: currencyHave,
          requesting: currencyWant,
          amount: parseFloat(amount),
          rate: 1.0, // Placeholder
          method,
        }),
      });

      if (res.ok) {
        // In a real app we would navigate home and re-fetch offers. 
        // For now, we use the mock behavior to trigger navigation
        navigateTo('home');
      } else {
        const error = await res.json();
        alert(error.message || 'Failed to create offer');
      }
    } catch (err) {
      alert('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto text-2xl">
            🔒
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">Authentication Required</h2>
            <p className="text-muted-foreground">You must log in to create a currency exchange offer.</p>
          </div>
          <div className="flex flex-col gap-3">
            <Button onClick={() => window.location.href = '/login'} className="w-full">
              Log In
            </Button>
            <Button variant="outline" onClick={() => navigateTo('home')} className="w-full">
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const isValid = currencyHave && currencyWant && amount && method && currencyHave !== currencyWant;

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
          <div>
            <h1 className="text-xl font-bold text-foreground">Create Exchange Offer</h1>
            <p className="text-xs text-muted-foreground">List your currency for exchange</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        <Card className="p-8 space-y-8">
          {/* Disclaimer */}
          <div className="bg-secondary/50 border border-border rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <p className="font-medium text-foreground">Important</p>
              <p className="text-muted-foreground">
                Payments are completed outside the app. We do not hold funds. Always confirm the counterparty's identity and rating before proceeding.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="space-y-6">
            {/* Currency You Have */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">
                Currency You Have
              </label>
              <select 
                value={currencyHave}
                onChange={(e) => setCurrencyHave(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-border bg-background text-foreground text-base"
              >
                <option value="">Select currency</option>
                {currencies.map(curr => (
                  <option key={curr} value={curr}>{curr}</option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">
                Amount
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-12 flex-1"
                />
                <div className="h-12 px-4 rounded-lg border border-border bg-secondary flex items-center text-foreground font-medium">
                  {currencyHave || 'XXX'}
                </div>
              </div>
            </div>

            {/* Currency You Want */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">
                Currency You Want
              </label>
              <select 
                value={currencyWant}
                onChange={(e) => setCurrencyWant(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-border bg-background text-foreground text-base"
              >
                <option value="">Select currency</option>
                {currencies.map(curr => (
                  <option 
                    key={curr} 
                    value={curr}
                    disabled={curr === currencyHave}
                  >
                    {curr}
                  </option>
                ))}
              </select>
            </div>

            {/* Payment Method */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">
                Preferred Payment Method
              </label>
              <select 
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-border bg-background text-foreground text-base"
              >
                <option value="">Select method</option>
                {methods.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Optional Notes */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">
                Additional Notes (Optional)
              </label>
              <textarea
                placeholder="E.g., Only exchanging with verified accounts, flexible on timing..."
                className="w-full p-4 rounded-lg border border-border bg-background text-foreground text-base resize-none h-24"
              />
            </div>

            {/* Exchange Rate Info */}
            {currencyHave && currencyWant && (
              <Card className="p-4 bg-secondary/50 border border-border space-y-2">
                <p className="text-xs text-muted-foreground">Current Market Rate</p>
                <p className="text-2xl font-bold text-foreground">
                  1 {currencyHave} = 1.00 {currencyWant}
                </p>
                <p className="text-xs text-muted-foreground">
                  Actual exchange rate will be agreed upon with your counterparty
                </p>
              </Card>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button 
              variant="outline"
              onClick={() => navigateTo('home')}
              className="flex-1 h-12"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleCreateOffer}
              disabled={!isValid}
              className="flex-1 h-12"
            >
              Create Offer
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
