// components/Sidebar.jsx
import React from 'react';
import {
  Home,
  ShoppingBag,
  PlusCircle,
  Receipt,
  Layers,
  TicketPercent
} from 'lucide-react';

const menu = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'products', label: 'Products', icon: ShoppingBag },
  { id: 'add', label: 'Add Product', icon: PlusCircle },
  { id: 'orders', label: 'Orders', icon: Receipt },
  { id: 'categories', label: 'Add Categories', icon: Layers },
  { id: 'ticket-percent', label: 'Ticket Percent', icon: TicketPercent },
];

const Sidebar = ({ active, setActive, darkMode }) => {
  return (
    <aside
      className={`w-64 shrink-0 border-r ${
        darkMode
          ? 'bg-gray-900 border-gray-700'
          : 'bg-gray-100 border-gray-300'
      }`}
    >
      <div className="p-4">
        <h2
          className={`text-lg font-bold mb-6 ${
            darkMode ? 'text-gray-100' : 'text-gray-900'
          }`}
        >
          Dashboard
        </h2>

        <nav className="space-y-1">
          {menu.map((m) => {
            const Icon = m.icon;

            return (
              <button
                key={m.id}
                onClick={() => setActive(m.id)}
                className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  active === m.id
                    ? darkMode
                      ? 'bg-gray-800 text-white'
                      : 'bg-gray-200 text-gray-900'
                    : darkMode
                    ? 'text-gray-300 hover:bg-gray-800'
                    : 'text-gray-600 hover:bg-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{m.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
