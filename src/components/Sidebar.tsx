import React from 'react';
import { 
  LayoutDashboard, 
  Trello, 
  Users, 
  BarChart3, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { View, cn } from '../types';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pipeline' as View, label: 'Pipeline', icon: Trello },
    { id: 'clients' as View, label: 'Clientes', icon: Users },
    { id: 'reports' as View, label: 'Relatórios', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 z-20">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
          <Trello className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">AgênciaCRM</h1>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
              currentView === item.id 
                ? "bg-teal-600 text-white shadow-lg shadow-teal-900/20" 
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5",
              currentView === item.id ? "text-white" : "text-slate-500 group-hover:text-slate-300"
            )} />
            <span className="font-medium">{item.label}</span>
            {currentView === item.id && (
              <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
};
