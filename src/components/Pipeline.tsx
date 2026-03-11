import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Calendar,
  DollarSign,
  User,
  X
} from 'lucide-react';
import { Deal, DealStage, Client, cn } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface PipelineProps {
  deals: Deal[];
  clients: Client[];
  onMoveDeal: (dealId: string, newStage: DealStage, lossReason?: string) => void;
  onAddDeal: (deal: Omit<Deal, 'id' | 'createdAt' | 'lastInteractionDate'>) => void;
}

const STAGES = Object.values(DealStage);

export const Pipeline: React.FC<PipelineProps> = ({ deals, clients, onMoveDeal, onAddDeal }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOwner, setSelectedOwner] = useState('Todos');

  const filteredDeals = deals.filter(deal => {
    const client = clients.find(c => c.id === deal.clientId);
    const matchesSearch = deal.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         client?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOwner = selectedOwner === 'Todos' || deal.owner === selectedOwner;
    return matchesSearch && matchesOwner;
  });

  const owners = Array.from(new Set(deals.map(d => d.owner)));

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Pipeline de Vendas</h2>
          <p className="text-slate-500 mt-1">Gerencie seus negócios e acompanhe o progresso do funil.</p>
        </div>
        <button 
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors shadow-lg shadow-teal-900/10"
        >
          <Plus className="w-5 h-5" />
          Novo Negócio
        </button>
      </header>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por negócio ou empresa..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select 
            className="bg-slate-50 border border-slate-200 rounded-lg text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            value={selectedOwner}
            onChange={(e) => setSelectedOwner(e.target.value)}
          >
            <option value="Todos">Todos os Responsáveis</option>
            {owners.map(owner => <option key={owner} value={owner}>{owner}</option>)}
          </select>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-max">
          {STAGES.map(stage => (
            <div key={stage} className="w-80 flex flex-col bg-slate-100/50 rounded-2xl p-4 border border-slate-200/60">
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-700">{stage}</h3>
                  <span className="bg-slate-200 text-slate-600 text-xs font-bold px-2 py-0.5 rounded-full">
                    {filteredDeals.filter(d => d.stage === stage).length}
                  </span>
                </div>
                <div className="text-xs font-bold text-slate-400">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
                    .format(filteredDeals.filter(d => d.stage === stage).reduce((acc, d) => acc + d.value, 0))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
                {filteredDeals.filter(d => d.stage === stage).map(deal => (
                  <DealCard 
                    key={deal.id} 
                    deal={deal} 
                    client={clients.find(c => c.id === deal.clientId)!} 
                    onMove={onMoveDeal}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Side Form */}
      <AnimatePresence>
        {isFormOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-[450px] bg-white shadow-2xl z-50 p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-slate-900">Novo Negócio</h3>
                <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>
              
              <NewDealForm 
                clients={clients} 
                onSubmit={(data) => {
                  onAddDeal(data);
                  setIsFormOpen(false);
                }} 
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const DealCard: React.FC<{ deal: Deal; client: Client; onMove: any }> = ({ deal, client, onMove }) => {
  const [showMoveMenu, setShowMoveMenu] = useState(false);

  return (
    <motion.div 
      layout
      className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-teal-200 transition-all group relative"
    >
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs font-bold text-teal-600 uppercase tracking-wider">{client?.name}</p>
        <button 
          onClick={() => setShowMoveMenu(!showMoveMenu)}
          className="p-1 text-slate-400 hover:text-slate-600 rounded opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
      
      <h4 className="font-semibold text-slate-900 mb-3 leading-tight">{deal.name}</h4>
      
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <DollarSign className="w-3 h-3" />
          <span className="font-medium text-slate-700">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(deal.value)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <User className="w-3 h-3" />
          <span>{deal.owner}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Calendar className="w-3 h-3" />
          <span>Última interação: {deal.lastInteractionDate}</span>
        </div>
      </div>

      {showMoveMenu && (
        <div className="absolute top-10 right-2 w-48 bg-white border border-slate-200 rounded-lg shadow-xl z-10 py-1 overflow-hidden">
          <p className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase bg-slate-50">Mover para:</p>
          {STAGES.filter(s => s !== deal.stage).map(stage => (
            <button
              key={stage}
              onClick={() => {
                if (stage === DealStage.LOST) {
                  const reason = prompt('Motivo da perda (obrigatório):');
                  if (reason) onMove(deal.id, stage, reason);
                } else {
                  onMove(deal.id, stage);
                }
                setShowMoveMenu(false);
              }}
              className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors"
            >
              {stage}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
};

const NewDealForm: React.FC<{ clients: Client[]; onSubmit: (data: any) => void }> = ({ clients, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    clientId: clients[0]?.id || '',
    value: '',
    owner: 'Ana Silva',
    stage: DealStage.LEAD
  });

  return (
    <form className="space-y-6" onSubmit={(e) => {
      e.preventDefault();
      onSubmit({ ...formData, value: Number(formData.value) });
    }}>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Nome do Negócio</label>
        <input 
          required
          type="text" 
          placeholder="Ex: Consultoria de Marketing"
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Cliente</label>
        <select 
          required
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none"
          value={formData.clientId}
          onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
        >
          {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Valor Estimado (R$)</label>
        <input 
          required
          type="number" 
          placeholder="0,00"
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none"
          value={formData.value}
          onChange={(e) => setFormData({ ...formData, value: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Responsável</label>
          <select 
            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none"
            value={formData.owner}
            onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
          >
            <option>Ana Silva</option>
            <option>Bruno Costa</option>
            <option>Carlos Santos</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Etapa Inicial</label>
          <select 
            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none"
            value={formData.stage}
            onChange={(e) => setFormData({ ...formData, stage: e.target.value as DealStage })}
          >
            {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <button 
        type="submit"
        className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold hover:bg-teal-700 transition-all shadow-lg shadow-teal-900/20 mt-4"
      >
        Criar Negócio
      </button>
    </form>
  );
};
