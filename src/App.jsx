// App.jsx
import React, { useState } from 'react';
import DashboardLayout from './components/DashboardLayout';
import StatsCards from './components/StatsCards';
import Home from './views/Home';
import Products from './views/Products';
import AddProductView from './views/AddProductView';
import Orders from './views/Orders';
import Categories from './views/Categories';
import TicketPercent from './views/TicketPercent'

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <DashboardLayout darkMode={darkMode} setDarkMode={setDarkMode}>
      {(active) => (
        <div>
          <StatsCards />
          <div className="mt-6">
            {active === 'home' && <Home />}
            {active === 'products' && <Products />}
            {active === 'add' && <AddProductView />}
            {active === 'orders' && <Orders />}
            {active === 'categories' && <Categories/>}
            {active === 'ticket-percent' && <TicketPercent/>}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default App;