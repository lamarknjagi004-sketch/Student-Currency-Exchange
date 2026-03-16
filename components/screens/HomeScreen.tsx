'use client';

import { useState, useEffect } from 'react';
import { useAppNavigation } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Star, Filter, Plus, User, LogOut, LogIn, Loader2 } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';

export default function HomeScreen() {
  const { navigateTo } = useAppNavigation();
  const [filterCurrency, setFilterCurrency] = useState('');
  const [filterMethod, setFilterMethod] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const { data: session, status } = useSession();
  
  const [offers, setOffers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await fetch('/api/offers');
        if (res.ok) {
          const data = await res.json();
          // Map DB structure to UI structure and provide fallbacks for reputation
          const mappedOffers = data.map((o: any) => ({
            ...o,
            user: { 
              name: o.user?.name || 'Anonymous User', 
              rating: 4.5, // Defaulting until rating system is built
              verified: true 
            },
            completedExchanges: 0,
          }));
          setOffers(mappedOffers);
        }
      } catch (error) {
        console.error("Failed to fetch offers", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOffers();
  }, []);

  const filteredOffers = offers.filter(offer => {
    if (filterCurrency && offer.requesting !== filterCurrency) return false;
    if (filterMethod && offer.method !== filterMethod) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">
              C
            </div>
            <h1 className="text-xl font-bold text-foreground hidden sm:block">CurrencyHub</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Button 
              size="sm"
              onClick={() => {
                if (status === 'unauthenticated') {
                  window.location.href = '/login';
                } else {
                  navigateTo('create-offer');
                }
              }}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Offer</span>
            </Button>
            
            {status === 'authenticated' ? (
              <>
                <Button 
                  size="sm"
                  variant="outline"
                  onClick={() => navigateTo('profile')}
                  className="gap-2"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{session?.user?.name || 'Profile'}</span>
                </Button>
                <Button 
                  size="sm"
                  variant="ghost"
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="gap-2"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
               <Button 
                  size="sm"
                  variant="outline"
                  onClick={() => {window.location.href = "/login"}}
                  className="gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search & Filter */}
        <div className="space-y-4 mb-8">
          <div className="flex gap-2 flex-col sm:flex-row">
            <Input
              placeholder="Search exchanges..."
              className="h-11 flex-1"
            />
            <Button 
              variant="outline"
              size="lg"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">Filter</span>
            </Button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <Card className="p-4 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Currency Needed</label>
                  <select 
                    value={filterCurrency}
                    onChange={(e) => setFilterCurrency(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-border bg-background text-foreground text-sm"
                  >
                    <option value="">All Currencies</option>
                    <option value="EUR">EUR (Euro)</option>
                    <option value="JPY">JPY (Yen)</option>
                    <option value="CAD">CAD (Canadian Dollar)</option>
                    <option value="USD">USD (US Dollar)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Payment Method</label>
                  <select 
                    value={filterMethod}
                    onChange={(e) => setFilterMethod(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-border bg-background text-foreground text-sm"
                  >
                    <option value="">All Methods</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="M-Pesa">M-Pesa</option>
                    <option value="PayPal">PayPal</option>
                  </select>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Offers Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-accent" />
            <p>Loading open offers...</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredOffers.map((offer) => (
              <Card
              key={offer.id}
              className="p-6 space-y-4 hover:border-accent/50 transition cursor-pointer hover:shadow-md"
              onClick={() => navigateTo('offer-detail', { offer })}
            >
              {/* Exchange Info */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {offer.amount} {offer.offering}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      → {offer.requesting}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-accent">
                      {offer.rate}
                    </p>
                    <p className="text-xs text-muted-foreground">Rate</p>
                  </div>
                </div>

                {/* Payment Method Badge */}
                <div className="inline-block px-3 py-1 rounded-full bg-secondary text-foreground text-xs font-medium">
                  {offer.method}
                </div>
              </div>

              {/* User Info */}
              <div className="border-t border-border pt-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-foreground flex items-center gap-2">
                      {offer.user.name}
                      {offer.user.verified && (
                        <span className="inline-block w-4 h-4 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs">
                          ✓
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {offer.completedExchanges} exchanges
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-foreground">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    {offer.user.rating}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Button 
                className="w-full h-11"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateTo('offer-detail', { offer });
                }}
              >
                View Details
              </Button>
            </Card>
          ))}
        </div>
        )}

        {filteredOffers.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-4">No offers found matching your criteria</p>
            <Button onClick={() => setFilterMethod('')}>Clear Filters</Button>
          </div>
        )}
      </main>
    </div>
  );
}
