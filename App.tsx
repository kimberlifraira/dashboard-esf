import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { Contact } from './types';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import NewContact from './pages/NewContact';
import NewProject from './pages/NewProject';
import MapPage from './pages/MapPage';
import Reports from './pages/Reports';
import ContactsList from './pages/ContactsList';
import IdeaBoard from './pages/IdeaBoard';
import ProjectHistory from './pages/ProjectHistory';
import SettingsPage from './pages/Settings';
import MembersManager from './pages/MembersManager';
import Prospecting from './pages/Prospecting';
import ProfileManagement from './pages/ProfileManagement';
import { Menu, Bell, User } from 'lucide-react';

const ProtectedLayout: React.FC = () => {
  const { currentUser } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // State for Contact Editing
  const [contactToEdit, setContactToEdit] = useState<Contact | null>(null);

  const handleEditContact = (contact: Contact) => {
      setContactToEdit(contact);
      setActiveTab('new-contact');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard navigateTo={setActiveTab} />;
      case 'new-contact':
        return <NewContact 
                  onSave={() => { setActiveTab('contacts'); setContactToEdit(null); }} 
                  contactToEdit={contactToEdit}
               />;
      case 'new-project':
        return <NewProject onSave={() => setActiveTab('dashboard')} />;
      case 'mapping':
        return <MapPage />;
      case 'reports':
        return <Reports />;
      case 'contacts':
        return <ContactsList onEdit={handleEditContact} />;
      case 'prospecting':
        return <Prospecting />;
      case 'ideas':
        return <IdeaBoard />;
      case 'history':
        return <ProjectHistory />;
      case 'members':
        return <MembersManager />;
      case 'profile-manager':
        return <ProfileManagement />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard navigateTo={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
      
      {/* Sidebar - Hidden on mobile unless toggled */}
      <div className={`fixed lg:static z-50 transition-transform duration-300 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
         <Sidebar activeTab={activeTab} setActiveTab={(tab) => { 
             setActiveTab(tab); 
             setMobileMenuOpen(false); 
             // Reset edit state if leaving new-contact without saving, though ideal UX might warn
             if (tab !== 'new-contact') setContactToEdit(null);
         }} />
      </div>

      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 h-20 px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
            <button 
                className="lg:hidden text-gray-500"
                onClick={() => setMobileMenuOpen(true)}
            >
                <Menu />
            </button>
            
            <div className="flex items-center ml-auto space-x-6">
                <button className="relative p-2 text-gray-400 hover:text-esf-600 transition-colors">
                    <Bell size={22} />
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="flex items-center space-x-3 border-l pl-6 border-gray-100">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-gray-800">{currentUser?.name}</p>
                        <p className="text-xs text-esf-600 font-medium">{currentUser?.role}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-esf-50 flex items-center justify-center text-esf-700 font-bold border-2 border-white shadow-md overflow-hidden">
                         {currentUser?.avatar ? <img src={currentUser.avatar} alt="User" className="w-full h-full object-cover" /> : <User size={20} />}
                    </div>
                </div>
            </div>
        </header>

        {/* Content Area */}
        <div className="p-8 overflow-x-hidden">
            {renderContent()}
        </div>
      </main>
    </div>
  );
};

const AppContent: React.FC = () => {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? <ProtectedLayout /> : <Login />;
};

export default function App() {
  return (
    <AppContent />
  );
}