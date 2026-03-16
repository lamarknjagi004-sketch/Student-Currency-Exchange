'use client';

import { useAppNavigation } from '@/app/page';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Star, MapPin, CheckCircle2, ArrowLeft, Loader2, Save, Edit2, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { signOut } from 'next-auth/react';

export default function ProfileScreen() {
  const { navigateTo } = useAppNavigation();

  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [userProfile, setUserProfile] = useState({
    name: '',
    email: '',
    verified: true,
    rating: 4.8,
    completedExchanges: 0,
    joinedDate: 'Just Now',
    university: '',
    currencies: [] as string[],
    paymentMethods: [] as string[],
  });

  const [editForm, setEditForm] = useState({
    name: '',
    university: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const data = await res.json();
          const profileData = {
            name: data.name || '',
            email: data.email || '',
            verified: true, // Mocked for now
            rating: 4.8, // Mocked for now
            completedExchanges: 0,
            joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
            university: data.university || '',
            currencies: data.currencies || [],
            paymentMethods: data.paymentMethods || [],
          };
          setUserProfile(profileData);
          setEditForm({
            name: profileData.name,
            university: profileData.university,
          });
        }
      } catch (error) {
        console.error("Failed to fetch profile", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editForm.name,
          university: editForm.university,
        }),
      });
      if (res.ok) {
        setUserProfile(prev => ({
          ...prev,
          name: editForm.name,
          university: editForm.university,
        }));
        setIsEditing(false);
      } else {
        alert("Failed to update profile");
      }
    } catch (e) {
      alert("Error saving profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddPreference = async (field: 'currencies' | 'paymentMethods') => {
    const newValue = prompt(`Add new ${field === 'currencies' ? 'currency' : 'payment method'}:`);
    if (!newValue || !newValue.trim()) return;

    setIsSaving(true);
    try {
      const updatedArray = [...userProfile[field], newValue.trim()];
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          [field]: updatedArray,
        }),
      });

      if (res.ok) {
        setUserProfile(prev => ({
          ...prev,
          [field]: updatedArray,
        }));
      } else {
        alert(`Failed to add ${field}`);
      }
    } catch (e) {
      alert("Error updating profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemovePreference = async (field: 'currencies' | 'paymentMethods', valueToRemove: string) => {
    setIsSaving(true);
    try {
      const updatedArray = userProfile[field].filter(v => v !== valueToRemove);
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          [field]: updatedArray,
        }),
      });

      if (res.ok) {
        setUserProfile(prev => ({
          ...prev,
          [field]: updatedArray,
        }));
      } else {
        alert(`Failed to remove ${field}`);
      }
    } catch (e) {
      alert("Error updating profile");
    } finally {
      setIsSaving(false);
    }
  };

  const recentExchanges = [
    {
      id: 1,
      with: 'Jordan K.',
      gave: '500 USD',
      received: '475 EUR',
      date: '2 days ago',
      rating: 5,
    },
    {
      id: 2,
      with: 'Casey L.',
      gave: '200 GBP',
      received: '233 USD',
      date: '1 week ago',
      rating: 4,
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent mb-4" />
        <p className="text-muted-foreground">Loading Profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateTo('home')}
              className="p-0 h-auto"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl font-bold text-foreground">Your Profile</h1>
          </div>
          {isEditing ? (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => {
                setIsEditing(false);
                setEditForm({ name: userProfile.name, university: userProfile.university });
              }}>Cancel</Button>
              <Button size="sm" onClick={handleSave} disabled={isSaving}>
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Save
              </Button>
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
              <Edit2 className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Profile Header */}
        <Card className="p-8 space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Avatar & Basic Info */}
            <div className="flex-1 space-y-4">
              <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-4xl">
                👤
              </div>
              <div>
                {isEditing ? (
                  <Input
                    value={editForm.name}
                    onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                    className="mb-2 text-lg font-bold max-w-sm h-10"
                    placeholder="Your Full Name"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    {userProfile.name || "Anonymous User"}
                    {userProfile.verified && (
                      <span className="inline-block w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs">
                        ✓
                      </span>
                    )}
                  </h2>
                )}
                <p className="text-muted-foreground">{userProfile.email}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 flex-shrink-0">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground flex items-center justify-center gap-1">
                  {userProfile.rating}
                  <Star className="w-5 h-5 fill-accent text-accent" />
                </p>
                <p className="text-xs text-muted-foreground mt-1">Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">{userProfile.completedExchanges}</p>
                <p className="text-xs text-muted-foreground mt-1">Exchanges</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">Trusted</p>
                <p className="text-xs text-muted-foreground mt-1">Member</p>
              </div>
            </div>
          </div>

          {/* Verification & Details */}
          <div className="border-t border-border pt-6 grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Verification</p>
              <div className="space-y-2">
                {[
                  'Email Verified',
                  'University Verified',
                  'Phone Verified',
                  'Student ID Confirmed',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Account</p>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Member Since</p>
                  <p className="font-medium text-foreground">{userProfile.joinedDate}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">University</p>
                  {isEditing ? (
                    <Input
                      value={editForm.university}
                      onChange={e => setEditForm({ ...editForm, university: e.target.value })}
                      className="mt-1 max-w-sm h-9"
                      placeholder="e.g. State University"
                    />
                  ) : (
                    <p className="font-medium text-foreground flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {userProfile.university || 'Not added yet'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Currencies & Methods */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <h3 className="font-semibold text-foreground">Currencies</h3>
            <div className="flex flex-wrap gap-2">
              {userProfile.currencies.map((curr) => (
                <div
                  key={curr}
                  className="px-3 py-2 rounded-full bg-secondary text-foreground text-sm font-medium flex items-center gap-2"
                >
                  {curr}
                  {isEditing && (
                    <button
                      onClick={() => handleRemovePreference('currencies', curr)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {isEditing && (
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => handleAddPreference('currencies')}
                disabled={isSaving}
              >
                Add Currency
              </Button>
            )}
          </Card>

          <Card className="p-6 space-y-4">
            <h3 className="font-semibold text-foreground">Payment Methods</h3>
            <div className="space-y-2">
              {userProfile.paymentMethods.map((method) => (
                <div
                  key={method}
                  className="p-3 rounded-lg bg-secondary border border-border text-sm font-medium text-foreground flex items-center justify-between"
                >
                  {method}
                  {isEditing && (
                    <button
                      onClick={() => handleRemovePreference('paymentMethods', method)}
                      className="text-muted-foreground hover:text-destructive p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {isEditing && (
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => handleAddPreference('paymentMethods')}
                disabled={isSaving}
              >
                Add Payment Method
              </Button>
            )}
          </Card>
        </div>

        {/* Recent Exchanges */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground text-lg">Recent Exchanges</h3>
          <div className="space-y-3">
            {recentExchanges.map((exchange) => (
              <div
                key={exchange.id}
                className="p-4 rounded-lg bg-secondary/50 border border-border space-y-2"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-foreground">{exchange.with}</p>
                    <p className="text-sm text-muted-foreground">
                      {exchange.gave} → {exchange.received}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < exchange.rating
                              ? 'fill-accent text-accent'
                              : 'text-border'
                            }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{exchange.date}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Account Settings */}
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground text-lg">Account Settings</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full bg-transparent">
              Change Password
            </Button>
            <Button variant="outline" className="w-full bg-transparent">
              Privacy Settings
            </Button>
            <Button
              variant="outline"
              className="w-full text-destructive hover:text-destructive bg-transparent"
              onClick={() => signOut({ callbackUrl: '/' })}
            >
              Sign Out
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
