'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import LandingScreen from '@/components/screens/LandingScreen';

import HomeScreen from '@/components/screens/HomeScreen';
import CreateOfferScreen from '@/components/screens/CreateOfferScreen';
import OfferDetailScreen from '@/components/screens/OfferDetailScreen';
import ChatScreen from '@/components/screens/ChatScreen';
import TransactionCompleteScreen from '@/components/screens/TransactionCompleteScreen';
import ProfileScreen from '@/components/screens/ProfileScreen';

type ScreenType = 
  | 'landing' 
  | 'auth-signup'
  | 'auth-signin'
  | 'home' 
  | 'create-offer'
  | 'offer-detail'
  | 'chat'
  | 'transaction-complete'
  | 'profile';

interface AppContextType {
  currentScreen: ScreenType;
  navigateTo: (screen: ScreenType, data?: any) => void;
  selectedOffer?: any;
  user?: any;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppNavigation = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppNavigation must be used within AppProvider');
  }
  return context;
};

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');
  const [selectedOffer, setSelectedOffer] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const { status } = useSession();

  useEffect(() => {
    if (status === 'authenticated' && currentScreen === 'landing') {
      setCurrentScreen('home');
    }
  }, [status, currentScreen]);

  const navigateTo = (screen: ScreenType, data?: any) => {
    if (data?.offer) setSelectedOffer(data.offer);
    if (data?.user) setUser(data.user);
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <LandingScreen />;
      case 'auth-signup':
        window.location.href = "/signup";
        return null; // Return null while redirecting
      case 'auth-signin':
        window.location.href = "/login";
        return null; // Return null while redirecting
      case 'home':
        return <HomeScreen />;
      case 'create-offer':
        return <CreateOfferScreen />;
      case 'offer-detail':
        return <OfferDetailScreen offer={selectedOffer} />;
      case 'chat':
        return <ChatScreen offer={selectedOffer} />;
      case 'transaction-complete':
        return <TransactionCompleteScreen offer={selectedOffer} />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <LandingScreen />;
    }
  };

  return (
    <AppContext.Provider value={{ currentScreen, navigateTo, selectedOffer, user }}>
      <main className="min-h-screen bg-background">
        {renderScreen()}
      </main>
    </AppContext.Provider>
  );
}
