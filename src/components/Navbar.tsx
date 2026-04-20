import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Bell, ShieldAlert, Award } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab }) => {
  const { currentUser, setCurrentUser, alerts } = useAppContext();

  const activeAlertsCount = alerts.filter(a => a.active).length;

  const toggleRole = () => {
    setCurrentUser({
      ...currentUser,
      role: currentUser.role === 'resident' ? 'official' : 'resident',
      name: currentUser.role === 'resident' ? 'Supervisor Davis' : 'Alex Johnson',
      avatar: currentUser.role === 'resident'
        ? 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    });
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'feed', label: 'News Feed' },
    { id: 'issues', label: 'Report & Track' },
    { id: 'services', label: 'Services Directory' },
    { id: 'events', label: 'Events' }
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentTab('dashboard')}>
            <div className="bg-emerald-600 text-white p-2 rounded-xl flex items-center justify-center">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Our<span className="text-emerald-600 font-extrabold">Community</span>Hub
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex space-x-1 lg:space-x-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                  currentTab === tab.id
                    ? 'bg-emerald-50 text-emerald-700 font-semibold border-b-2 border-emerald-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* User Controls & Alerts */}
          <div className="flex items-center space-x-4">
            {/* Toggle Role */}
            <button
              onClick={toggleRole}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition border ${
                currentUser.role === 'official'
                  ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
                  : 'bg-amber-100 text-amber-800 border-amber-200'
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>{currentUser.role === 'official' ? 'Official Mode' : 'Resident Mode'}</span>
            </button>

            {/* Notifications */}
            <button
              onClick={() => setCurrentTab('feed')}
              className="relative p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            >
              <Bell className="h-6 w-6" />
              {activeAlertsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
              )}
            </button>

            {/* User Profile */}
            <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-emerald-500/30"
              />
              <div className="hidden sm:block text-left">
                <p className="text-sm font-semibold text-gray-800 leading-tight">{currentUser.name}</p>
                <p className="text-xs text-gray-400">{currentUser.verified ? 'Verified Citizen' : 'Registered User'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Nav Links */}
        <div className="flex md:hidden overflow-x-auto py-2 space-x-1 scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`flex-shrink-0 px-3 py-1.5 text-xs font-medium rounded-md ${
                currentTab === tab.id
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'text-gray-600 bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
