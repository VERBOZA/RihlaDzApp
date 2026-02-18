
import React, { useState, useEffect } from 'react';
import { AppScreen, User, UserRole, Trip, Booking, Message } from './types';
import { MOCK_USERS, MOCK_TRIPS } from './constants';

// Views
import Splash from './views/Splash';
import Login from './views/Login';
import Register from './views/Register';
import HomeDashboard from './views/HomeDashboard';
import Browse from './views/Browse';
import TripDetail from './views/TripDetail';
import GuideProfile from './views/GuideProfile';
import BookingFlow from './views/BookingFlow';
import MyBookings from './views/MyBookings';
import GuideDashboard from './views/GuideDashboard';
import ProfileSettings from './views/ProfileSettings';
import ChatView from './views/ChatView';
import EditProfile from './views/EditProfile';
import NotificationsView from './views/NotificationsView';
import PaymentsView from './views/PaymentsView';

// Components
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.SPLASH);
  const [user, setUser] = useState<User | null>(null);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [chatPartner, setChatPartner] = useState<User | null>(null);
  const [prevScreen, setPrevScreen] = useState<AppScreen>(AppScreen.HOME);
  
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'b-initial-1',
      tripId: 't1',
      travelerId: 'u1',
      guideId: 'u2',
      date: '15 Dec 2024',
      status: 'confirmed',
      totalPrice: 450,
      guests: 1
    },
    {
      id: 'b-history-1',
      tripId: 't2',
      travelerId: 'u1',
      guideId: 'u2',
      date: '10 Nov 2024',
      status: 'completed',
      totalPrice: 85,
      guests: 2
    },
    {
      id: 'b-history-2',
      tripId: 't3',
      travelerId: 'u1',
      guideId: 'u2',
      date: '22 Oct 2024',
      status: 'completed',
      totalPrice: 240,
      guests: 2
    }
  ]);

  useEffect(() => {
    if (screen === AppScreen.SPLASH) {
      const timer = setTimeout(() => {
        setScreen(AppScreen.LOGIN);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'info' = 'info') => {
    setToast({ message, type });
  };

  const handleNavigate = (newScreen: AppScreen) => {
    setPrevScreen(screen);
    setScreen(newScreen);
  };

  const handleLogin = (email: string) => {
    const foundUser = MOCK_USERS.find(u => u.email === email);
    if (foundUser) {
      setUser({ ...foundUser });
      setScreen(foundUser.role === UserRole.GUIDE ? AppScreen.GUIDE_DASHBOARD : AppScreen.HOME);
      showToast(`Welcome back, ${foundUser.name.split(' ')[0]}!`, 'success');
    }
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    showToast("Profile updated successfully", "success");
    setScreen(AppScreen.PROFILE_SETTINGS);
  };

  const handleLogout = () => {
    setUser(null);
    setScreen(AppScreen.LOGIN);
    showToast("Logged out successfully");
  };

  const navigateToTrip = (trip: Trip) => {
    setSelectedTrip(trip);
    handleNavigate(AppScreen.TRIP_DETAIL);
  };

  const navigateToGuide = (guideId: string) => {
    setSelectedGuideId(guideId);
    handleNavigate(AppScreen.GUIDE_PROFILE);
  };

  const startChat = (partnerId: string) => {
    const partner = MOCK_USERS.find(u => u.id === partnerId) || { id: partnerId, name: 'Support', avatar: 'https://picsum.photos/seed/support/100', role: UserRole.ADMIN } as User;
    setChatPartner(partner);
    handleNavigate(AppScreen.CHAT);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.map(b => 
      b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
    ));
    showToast("Trip cancelled successfully", 'success');
  };

  const renderScreen = () => {
    switch (screen) {
      case AppScreen.SPLASH: return <Splash />;
      case AppScreen.LOGIN: return <Login onLogin={handleLogin} onNavigateRegister={() => handleNavigate(AppScreen.REGISTER)} showToast={showToast} />;
      case AppScreen.REGISTER: return <Register onRegister={() => handleNavigate(AppScreen.LOGIN)} onNavigateLogin={() => handleNavigate(AppScreen.LOGIN)} />;
      case AppScreen.HOME: return user ? <HomeDashboard user={user} onSelectTrip={navigateToTrip} onSeeAll={() => handleNavigate(AppScreen.BROWSE)} onOpenProfile={() => handleNavigate(AppScreen.PROFILE_SETTINGS)} onNavigate={handleNavigate} showToast={showToast} /> : null;
      case AppScreen.BROWSE: return <Browse onSelectTrip={navigateToTrip} showToast={showToast} />;
      case AppScreen.TRIP_DETAIL: return selectedTrip ? <TripDetail trip={selectedTrip} onBack={() => handleNavigate(AppScreen.HOME)} onBook={() => handleNavigate(AppScreen.BOOKING_FLOW)} onViewGuide={navigateToGuide} showToast={showToast} /> : null;
      case AppScreen.GUIDE_PROFILE: return selectedGuideId ? <GuideProfile guideId={selectedGuideId} onBack={() => handleNavigate(AppScreen.TRIP_DETAIL)} onStartChat={() => startChat(selectedGuideId)} showToast={showToast} /> : null;
      case AppScreen.BOOKING_FLOW: return selectedTrip ? <BookingFlow trip={selectedTrip} onCancel={() => handleNavigate(AppScreen.TRIP_DETAIL)} onComplete={(booking) => { setBookings([...bookings, booking]); handleNavigate(AppScreen.MY_BOOKINGS); showToast("Adventure booked!", 'success'); }} /> : null;
      case AppScreen.MY_BOOKINGS: return <MyBookings bookings={bookings} trips={MOCK_TRIPS} onCancelBooking={handleCancelBooking} showToast={showToast} onStartChat={startChat} />;
      case AppScreen.GUIDE_DASHBOARD: return user ? <GuideDashboard guide={user} showToast={showToast} /> : null;
      case AppScreen.PROFILE_SETTINGS: return user ? <ProfileSettings user={user} onLogout={handleLogout} showToast={showToast} onNavigate={handleNavigate} /> : null;
      case AppScreen.CHAT: return user && chatPartner ? <ChatView user={user} partner={chatPartner} onBack={() => handleNavigate(prevScreen)} /> : null;
      case AppScreen.EDIT_PROFILE: return user ? <EditProfile user={user} onSave={handleUpdateUser} onBack={() => handleNavigate(AppScreen.PROFILE_SETTINGS)} /> : null;
      case AppScreen.NOTIFICATIONS: return <NotificationsView onBack={() => handleNavigate(prevScreen)} />;
      case AppScreen.PAYMENTS: return <PaymentsView onBack={() => handleNavigate(AppScreen.PROFILE_SETTINGS)} showToast={showToast} />;
      default: return null;
    }
  };

  const showNav = ![AppScreen.SPLASH, AppScreen.LOGIN, AppScreen.REGISTER, AppScreen.BOOKING_FLOW, AppScreen.CHAT, AppScreen.EDIT_PROFILE, AppScreen.NOTIFICATIONS, AppScreen.PAYMENTS].includes(screen);

  return (
    <div className="max-w-md mx-auto h-screen bg-white relative shadow-2xl overflow-hidden flex flex-col">
      <main className="flex-1 overflow-y-auto no-scrollbar relative">
        {renderScreen()}
        {toast && (
          <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4">
            <div className={`px-6 py-3 rounded-2xl shadow-xl text-white text-sm font-bold flex items-center gap-2 whitespace-nowrap ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-gray-800'}`}>
              {toast.message}
            </div>
          </div>
        )}
      </main>
      {showNav && user && <Navigation currentScreen={screen} setScreen={handleNavigate} />}
    </div>
  );
};

export default App;
