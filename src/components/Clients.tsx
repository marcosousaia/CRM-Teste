import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Building2, 
  Mail, 
  Phone, 
  ExternalLink,
  MessageSquare,
  History,
  FileText,
  X,
  User,
  Calendar
} from 'lucide-react';
import { Client, Interaction, Deal, InteractionType, ClientStatus, cn } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { differenceInDays, parseISO } from 'date-fns';

interface ClientsProps {
  clients: Client[];
  interactions: Interaction[];
  deals: Deal[];
  onAddInteraction: (interaction: Omit<Interaction, 'id'>) => void;
}

export const Clients: React.FC<ClientsProps> = ({ clients, interactions, deals, onAddInteraction }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isInteractionFormOpen, setIsInteractionFormOpen] = useState(false);

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.segment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Clientes e Contatos</h2>
          <p className="text-slate-500 mt-1">Gerencie sua base de clientes e histórico de relacionamento.</p>
        </div>
        <button className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors shadow-lg shadow-teal-900/10">
          <Plus className="w-5 h-5" />
          Novo Cliente
        </button>
      </header>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por nome, segmento..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
          <Filter className="w-4 h-4" />
          Filtros
        </button>
      </div>

      {/* Clients Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Empresa</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Segmento</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Responsável</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Último Contato</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredClients.map(client => {
              const daysSinceContact = differenceInDays(new Date(), parseISO(client.lastContactDate));
              const isAlert = daysSinceContact > 15;

              return (
                <tr 
                  key={client.id} 
                  onClick={() => setSelectedClient(client)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-teal-100 group-hover:text-teal-600 transition-colors">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-slate-900">{client.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{client.segment}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{client.owner}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-bold",
                      client.status === ClientStatus.ACTIVE ? "bg-emerald-100 text-emerald-700" :
                      client.status === ClientStatus.PROSPECT ? "bg-blue-100 text-blue-700" :
                      "bg-slate-100 text-slate-700"
                    )}>
                      {client.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-sm font-medium",
                      isAlert ? "text-rose-600" : "text-slate-600"
                    )}>
                      {client.lastContactDate}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Client Details Side Panel */}
      <AnimatePresence>
        {selectedClient && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedClient(null)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-[600px] bg-white shadow-2xl z-50 overflow-y-auto custom-scrollbar"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-teal-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                      <Building2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{selectedClient.name}</h3>
                      <p className="text-slate-500">{selectedClient.segment} • {selectedClient.size}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedClient(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <X className="w-6 h-6 text-slate-400" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dados da Empresa</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span>CNPJ: {selectedClient.cnpj}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <ExternalLink className="w-4 h-4 text-slate-400" />
                        <a href={`https://${selectedClient.website}`} className="text-teal-600 hover:underline">{selectedClient.website}</a>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <User className="w-4 h-4 text-slate-400" />
                        <span>Responsável: {selectedClient.owner}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contatos</h4>
                    {selectedClient.contacts.map(contact => (
                      <div key={contact.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-sm font-bold text-slate-900">{contact.name}</p>
                        <p className="text-xs text-slate-500 mb-2">{contact.role}</p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs text-slate-600">
                            <Mail className="w-3 h-3" />
                            <span>{contact.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-600">
                            <Phone className="w-3 h-3" />
                            <span>{contact.phone}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Histórico de Interações</h4>
                    <button 
                      onClick={() => setIsInteractionFormOpen(true)}
                      className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      Registrar Interação
                    </button>
                  </div>

                  <div className="space-y-4">
                    {interactions.filter(i => i.clientId === selectedClient.id).map(interaction => (
                      <div key={interaction.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-bold text-slate-600 uppercase">
                            {interaction.type}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">{interaction.date}</span>
                        </div>
                        <p className="text-sm text-slate-700">{interaction.description}</p>
                        <p className="text-[10px] text-slate-400 mt-2">Por {interaction.owner}</p>
                      </div>
                    ))}
                  </div>

                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-8">Negócios Vinculados</h4>
                  <div className="space-y-3">
                    {deals.filter(d => d.clientId === selectedClient.id).map(deal => (
                      <div key={deal.id} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                        <div>
                          <p className="text-sm font-bold text-slate-900">{deal.name}</p>
                          <p className="text-xs text-slate-500">{deal.stage}</p>
                        </div>
                        <p className="text-sm font-bold text-teal-600">
                          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(deal.value)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-8">Anotações</h4>
                  <textarea 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    rows={4}
                    defaultValue={selectedClient.notes}
                  />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Interaction Form Modal */}
      <AnimatePresence>
        {isInteractionFormOpen && selectedClient && (
          <div className="fixed inset-0 flex items-center justify-center z-[60] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsInteractionFormOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">Registrar Interação</h3>
                <button onClick={() => setIsInteractionFormOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                onAddInteraction({
                  clientId: selectedClient.id,
                  type: formData.get('type') as InteractionType,
                  date: formData.get('date') as string,
                  owner: formData.get('owner') as string,
                  description: formData.get('description') as string,
                });
                setIsInteractionFormOpen(false);
              }}>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Tipo</label>
                  <select name="type" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-teal-500">
                    {Object.values(InteractionType).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Data</label>
                    <input name="date" type="date" required className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-teal-500" defaultValue={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Responsável</label>
                    <select name="owner" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-teal-500">
                      <option>Ana Silva</option>
                      <option>Bruno Costa</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Descrição</label>
                  <textarea name="description" required rows={4} className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-teal-500" placeholder="O que foi discutido?" />
                </div>
                <button type="submit" className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-lg shadow-teal-900/20 mt-4">
                  Salvar Interação
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
