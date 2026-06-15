import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { AppScreen, UserSession, Property, AppNotification } from './types';
import { mockProperties, mockNotifications } from './mockData';
import { DeviceSimulator } from './components/DeviceSimulator';
import { ScreenSplash, ScreenOnboarding, ScreenRegister } from './components/AuthScreens';
import { ScreenHome, ScreenDetails } from './components/PropertiesScreens';
import { ScreenSearchMap, ScreenFavorites, ScreenNotifications } from './components/MapAndInteractiveScreens';
import { ScreenProfile, ScreenSettings, ScreenPayment, ScreenSuccess } from './components/UserAndPaymentScreens';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('splash');
  const [session, setSession] = useState<UserSession>({
    fullName: '',
    email: '',
    phone: '',
    phoneCode: '+1',
    favorites: ['prop-us-1', 'prop-en-1'], // default properties saved initially for rich aesthetic
    isAuthenticated: false
  });
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(mockProperties[2]); // default to North shore Ground
  const [notifications, setNotifications] = useState<AppNotification[]>(mockNotifications);
  const [searchQuery, setSearchQuery] = useState('Chicago');

  // Auto transition from splash to onboarding
  const handleSplashComplete = () => {
    setCurrentScreen('onboarding');
  };

  const handleUpdateSession = (updates: Partial<UserSession>) => {
    setSession(prev => ({ ...prev, ...updates }));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleSelectProperty = (property: Property) => {
    setSelectedProperty(property);
  };

  const activeFavoritesCount = session.favorites.length;
  const unreadCount = notifications.length;

  return (
    <DeviceSimulator
      currentScreen={currentScreen}
      onNavigate={setCurrentScreen}
      unreadNotificationsCount={unreadCount}
      favoritesCount={activeFavoritesCount}
      isAuthenticated={session.isAuthenticated}
      sessionName={session.fullName}
    >
      <AnimatePresence mode="wait">
        {currentScreen === 'splash' && (
          <ScreenSplash key="splash" onComplete={handleSplashComplete} />
        )}

        {currentScreen === 'onboarding' && (
          <ScreenOnboarding
            key="onboarding"
            currentScreen={currentScreen}
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
          />
        )}

        {currentScreen === 'register' && (
          <ScreenRegister
            key="register"
            currentScreen={currentScreen}
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
          />
        )}

        {currentScreen === 'home' && (
          <ScreenHome
            key="home"
            onNavigate={setCurrentScreen}
            selectedProperty={selectedProperty}
            onSelectProperty={handleSelectProperty}
            session={session}
            onUpdateSession={handleUpdateSession}
            onOpenNotifications={() => setCurrentScreen('notifications')}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {currentScreen === 'details' && (
          <ScreenDetails
            key="details"
            onNavigate={setCurrentScreen}
            selectedProperty={selectedProperty}
            onSelectProperty={handleSelectProperty}
            session={session}
            onUpdateSession={handleUpdateSession}
            onOpenNotifications={() => setCurrentScreen('notifications')}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {currentScreen === 'search' && (
          <ScreenSearchMap
            key="search"
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
            onSelectProperty={handleSelectProperty}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {currentScreen === 'favorites' && (
          <ScreenFavorites
            key="favorites"
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
            onSelectProperty={handleSelectProperty}
          />
        )}

        {currentScreen === 'notifications' && (
          <ScreenNotifications
            key="notifications"
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
            onSelectProperty={handleSelectProperty}
            notifications={notifications}
            onClearNotifications={handleClearNotifications}
          />
        )}

        {currentScreen === 'profile' && (
          <ScreenProfile
            key="profile"
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
            selectedProperty={selectedProperty}
          />
        )}

        {currentScreen === 'settings' && (
          <ScreenSettings
            key="settings"
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
            selectedProperty={selectedProperty}
          />
        )}

        {currentScreen === 'payment' && (
          <ScreenPayment
            key="payment"
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
            selectedProperty={selectedProperty}
          />
        )}

        {currentScreen === 'success' && (
          <ScreenSuccess
            key="success"
            onNavigate={setCurrentScreen}
            session={session}
            onUpdateSession={handleUpdateSession}
            selectedProperty={selectedProperty}
          />
        )}
      </AnimatePresence>
    </DeviceSimulator>
  );
}
