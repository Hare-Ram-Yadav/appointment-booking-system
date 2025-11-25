import React from 'react';
import { ViewState, Role } from '../types';
import { Stethoscope, MessageSquare, Calendar, Home, Video, User, LogOut, LayoutDashboard, TestTube } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  userRole: Role;
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, userRole, onNavigate, onLogout }) => {
  
  const getNavItems = () => {
    
    if (userRole === 'ADMIN') {
      return [
        { id: ViewState.ADMIN_DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
        { id: ViewState.PROFILE, label: 'Settings', icon: User },
      ];
    }

    if (userRole === 'DOCTOR') {
      return [
        { id: ViewState.DOCTOR_DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
        { id: ViewState.PROFILE, label: 'Profile', icon: User },
      ];
    }

    // Patient Items
    return [
      { id: ViewState.HOME, label: 'Home', icon: Home },
      { id: ViewState.DOCTORS, label: 'Doctors', icon: Stethoscope },
      { id: ViewState.LABS, label: 'Lab Tests', icon: TestTube },
      { id: ViewState.CONSULTATION, label: 'AI Chat', icon: MessageSquare },
      { id: ViewState.APPOINTMENTS, label: 'My Visits', icon: Calendar },
      { id: ViewState.PROFILE, label: 'Profile', icon: User },
    ];
  };

  const navItems = getNavItems();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg md:top-0 md:bottom-auto md:px-8 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4">
        <div className="hidden md:flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate(userRole === 'PATIENT' ? ViewState.HOME : userRole === 'ADMIN' ? ViewState.ADMIN_DASHBOARD : ViewState.DOCTOR_DASHBOARD)}>
          <div className="bg-primary p-2 rounded-lg">
            <Video className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-slate-800">MediConnect</span>
          <span className="ml-2 px-2 py-0.5 rounded text-xs font-bold bg-gray-100 text-gray-500">{userRole}</span>
        </div>

        <div className="flex w-full md:w-auto justify-around md:space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-2 px-3 py-2 rounded-md transition-colors ${
                currentView === item.id
                  ? 'text-primary bg-sky-50 font-medium'
                  : 'text-gray-500 hover:text-primary hover:bg-gray-50'
              }`}
            >
              <item.icon className={`w-6 h-6 md:w-5 md:h-5 ${currentView === item.id ? 'stroke-2' : 'stroke-1.5'}`} />
              <span className="text-xs md:text-sm hidden md:inline">{item.label}</span>
              <span className="text-[10px] md:hidden">{item.label}</span>
            </button>
          ))}
          
          <button
            onClick={onLogout}
            className="flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-2 px-3 py-2 rounded-md text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-6 h-6 md:w-5 md:h-5" />
            <span className="text-xs md:text-sm hidden md:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};