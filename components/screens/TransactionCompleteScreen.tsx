'use client';

import { useState } from 'react';
import { useAppNavigation } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface TransactionCompleteScreenProps {
  offer?: any;
}

export default function TransactionCompleteScreen({ offer }: TransactionCompleteScreenProps) {
  const { navigateTo } = useAppNavigation();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!offer) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No exchange found</p>
          <Button 
            onClick={() => navigateTo('home')}
            className="mt-4"
          >
            Back to Home
          </Button>
        </Card>
      </div>
    );
  }

  const handleSubmitFeedback = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex flex-col items-center justify-center px-4">
        <Card className="max-w-md w-full p-8 text-center space-y-6">
          {/* Success Icon */}
          <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto">
            <div className="text-5xl">✓</div>
          </div>

          {/* Success Message */}
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">Exchange Complete!</h1>
            <p className="text-muted-foreground">
              You successfully exchanged {offer.amount} {offer.offering} for {(offer.amount * offer.rate).toFixed(0)} {offer.requesting}
            </p>
          </div>

          {/* Exchange Summary */}
          <Card className="p-4 bg-secondary/50 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">You sent:</span>
              <span className="font-semibold text-foreground">{(offer.amount * offer.rate).toFixed(2)} {offer.requesting}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">You received:</span>
              <span className="font-semibold text-accent">{offer.amount} {offer.offering}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Exchange with:</span>
              <span className="font-semibold text-foreground">{offer.user.name}</span>
            </div>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Rating Given</p>
              <p className="text-2xl font-bold text-foreground flex items-center justify-center gap-1">
                {rating}
                <Star className="w-5 h-5 fill-accent text-accent" />
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Your Status</p>
              <p className="text-sm font-semibold text-accent">Trusted Member</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 flex-col sm:flex-row">
            <Button 
              variant="outline"
              onClick={() => navigateTo('profile')}
              className="flex-1"
            >
              View Profile
            </Button>
            <Button 
              onClick={() => navigateTo('home')}
              className="flex-1"
            >
              Find More Exchanges
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-foreground">Rate This Exchange</h1>
          <p className="text-xs text-muted-foreground">Help build trust in the community</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        <Card className="p-8 space-y-8">
          {/* Exchange Summary */}
          <div className="bg-secondary/50 rounded-lg p-6 space-y-4">
            <h3 className="font-semibold text-foreground">Exchange Summary</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-muted-foreground mb-1">You sent</p>
                <p className="text-2xl font-bold text-foreground">
                  {(offer.amount * offer.rate).toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">{offer.requesting}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">You received</p>
                <p className="text-2xl font-bold text-accent">
                  {offer.amount}
                </p>
                <p className="text-sm text-muted-foreground">{offer.offering}</p>
              </div>
            </div>
            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground mb-1">Exchange partner</p>
              <p className="font-semibold text-foreground">{offer.user.name}</p>
            </div>
          </div>

          {/* User Card */}
          <Card className="p-6 border border-border space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-3xl">
                👤
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{offer.user.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {offer.completedExchanges + 1} completed exchanges
                </p>
              </div>
            </div>
          </Card>

          {/* Rating Section */}
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">
                Rate This Exchange
              </label>
              <div className="flex gap-3 justify-center py-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-10 h-10 ${
                        star <= rating
                          ? 'fill-accent text-accent'
                          : 'text-border'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-sm text-muted-foreground">
                {rating === 0 && 'Click to rate'}
                {rating === 1 && 'Poor'}
                {rating === 2 && 'Fair'}
                {rating === 3 && 'Good'}
                {rating === 4 && 'Very Good'}
                {rating === 5 && 'Excellent'}
              </p>
            </div>

            {/* Feedback */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground block">
                Leave Feedback (Optional)
              </label>
              <textarea
                placeholder="Share your experience with this exchange..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full p-4 rounded-lg border border-border bg-background text-foreground resize-none h-24 text-sm"
              />
              <p className="text-xs text-muted-foreground">
                Your honest feedback helps other students make informed decisions
              </p>
            </div>

            {/* Checklist */}
            <div className="bg-secondary/50 rounded-lg p-4 space-y-3">
              <p className="text-sm font-medium text-foreground mb-3">Rate based on:</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex gap-2">
                  <span className="flex-shrink-0">•</span>
                  <span>Responsiveness and communication</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex-shrink-0">•</span>
                  <span>Accuracy of exchange rate agreed</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex-shrink-0">•</span>
                  <span>Timeliness of fund transfer</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex-shrink-0">•</span>
                  <span>Honesty and trustworthiness</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button 
              variant="outline"
              onClick={() => navigateTo('home')}
              className="flex-1"
            >
              Skip Rating
            </Button>
            <Button 
              onClick={handleSubmitFeedback}
              disabled={rating === 0}
              className="flex-1"
            >
              Submit Rating
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
