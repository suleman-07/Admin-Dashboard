// components/DashboardLayout.jsx
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';

const DashboardLayout = ({ darkMode, setDarkMode, children: childrenProp }) => {
  const [active, setActive] = useState('home');

  // childrenProp can optionally be a function that renders based on `active`
  const renderContent = () => {
    if (typeof childrenProp === 'function') return childrenProp(active);
    return childrenProp;
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'light bg-gray-100'}`}>
      <DashboardHeader darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className="flex">
        <Sidebar active={active} setActive={setActive} darkMode={darkMode} />
        <main className="flex-1 p-4 md:p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
