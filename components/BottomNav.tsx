
import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: string;
  label: string;
  view: View;
  isActive: boolean;
  onClick: (view: View) => void;
}> = ({ icon, label, view, isActive, onClick }) => (
  <button
    onClick={() => onClick(view)}
    className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-sm transition-colors duration-200 ${
      isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-500'
    }`}
  >
    <i className={`fas ${icon} text-2xl mb-1`}></i>
    <span>{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setCurrentView }) => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_5px_-1px_rgba(0,0,0,0.1)] md:hidden">
      <div className="flex justify-around">
        <NavItem
          icon="fa-bullhorn"
          label="Report"
          view={View.REPORT}
          isActive={currentView === View.REPORT}
          onClick={setCurrentView}
        />
        <NavItem
          icon="fa-map-marked-alt"
          label="Map"
          view={View.MAP}
          isActive={currentView === View.MAP}
          onClick={setCurrentView}
        />
        <NavItem
          icon="fa-book-medical"
          label="Resources"
          view={View.RESOURCES}
          isActive={currentView === View.RESOURCES}
          onClick={setCurrentView}
        />
      </div>
    </footer>
  );
};

export default BottomNav;
