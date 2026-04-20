import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { EmergencyAlertBanner } from './components/EmergencyAlertBanner';
import { Dashboard } from './components/Dashboard';
import { NewsFeed } from './components/NewsFeed';
import { IssueReporter } from './components/IssueReporter';
import { ServicesDirectory } from './components/ServicesDirectory';
import { EventCalendar } from './components/EventCalendar';

const AppContent: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');

  const renderTabContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard setCurrentTab={setCurrentTab} />;
      case 'feed':
        return <NewsFeed />;
      case 'issues':
        return <IssueReporter />;
      case 'services':
        return <ServicesDirectory />;
      case 'events':
        return <EventCalendar />;
      default:
        return <Dashboard setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <EmergencyAlertBanner />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {renderTabContent()}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12 py-6 text-center text-xs text-gray-400 font-medium">
        <div>
          &copy; {new Date().getFullYear()} Oakwood Community Support Division. Open source civic initiatives.
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
