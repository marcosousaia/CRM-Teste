/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Pipeline } from './components/Pipeline';
import { Clients } from './components/Clients';
import { Reports } from './components/Reports';
import { View, Client, Deal, Interaction, DealStage, InteractionType } from './types';
import { MOCK_CLIENTS, MOCK_DEALS, MOCK_INTERACTIONS } from './constants';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
  const [deals, setDeals] = useState<Deal[]>(MOCK_DEALS);
  const [interactions, setInteractions] = useState<Interaction[]>(MOCK_INTERACTIONS);

  // Business Logic: Add new deal
  const addDeal = (deal: Omit<Deal, 'id' | 'createdAt' | 'lastInteractionDate'>) => {
    const newDeal: Deal = {
      ...deal,
      id: `d${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      lastInteractionDate: new Date().toISOString().split('T')[0],
    };
    setDeals([...deals, newDeal]);
  };

  // Business Logic: Move deal stage
  const moveDeal = (dealId: string, newStage: DealStage, lossReason?: string) => {
    setDeals(deals.map(d => 
      d.id === dealId 
        ? { ...d, stage: newStage, lossReason: newStage === DealStage.LOST ? lossReason : undefined } 
        : d
    ));
  };

  // Business Logic: Add interaction
  const addInteraction = (interaction: Omit<Interaction, 'id'>) => {
    const newInteraction: Interaction = {
      ...interaction,
      id: `i${Date.now()}`,
    };
    setInteractions([newInteraction, ...interactions]);
    
    // Update client's last contact date
    setClients(clients.map(c => 
      c.id === interaction.clientId 
        ? { ...c, lastContactDate: interaction.date } 
        : c
    ));

    // Update deal's last interaction date if applicable
    setDeals(deals.map(d => 
      d.clientId === interaction.clientId 
        ? { ...d, lastInteractionDate: interaction.date } 
        : d
    ));
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard clients={clients} deals={deals} interactions={interactions} />;
      case 'pipeline':
        return (
          <Pipeline 
            deals={deals} 
            clients={clients} 
            onMoveDeal={moveDeal} 
            onAddDeal={addDeal} 
          />
        );
      case 'clients':
        return (
          <Clients 
            clients={clients} 
            interactions={interactions} 
            deals={deals}
            onAddInteraction={addInteraction} 
          />
        );
      case 'reports':
        return <Reports deals={deals} clients={clients} interactions={interactions} />;
      default:
        return <Dashboard clients={clients} deals={deals} interactions={interactions} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 ml-64 p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
