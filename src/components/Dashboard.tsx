import React from 'react';
import { 
  Users, 
  Briefcase, 
  DollarSign, 
  Clock, 
  AlertCircle,
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { Client, Deal, Interaction, DealStage, cn } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { differenceInDays, parseISO } from 'date-fns';

interface DashboardProps {
  clients: Client[];
  deals: Deal[];
  interactions: Interaction[];
}

export const Dashboard: React.FC<DashboardProps> = ({ clients, deals, interactions }) => {
  const activeClients = clients.filter(c => c.status === 'Ativo').length;
  const openDeals = deals.filter(d => d.stage !== DealStage.WON && d.stage !== DealStage.LOST).length;
  const pipelineValue = deals
    .filter(d => d.stage !== DealStage.WON && d.stage !== DealStage.LOST)
    .reduce((acc, d) => acc + d.value, 0);
  
  const alerts = clients.filter(c => {
    const days = differenceInDays(new Date(), parseISO(c.lastContactDate));
    return days > 15;
  });

  // Funnel Data
  const funnelData = [
    { name: 'Leads', value: deals.filter(d => d.stage === DealStage.LEAD).length },
    { name: 'Qualificados', value: deals.filter(d => d.stage === DealStage.QUALIFIED).length },
    { name: 'Propostas', value: deals.filter(d => d.stage === DealStage.PROPOSAL_SENT).length },
    { name: 'Negociação', value: deals.filter(d => d.stage === DealStage.NEGOTIATION).length },
    { name: 'Ganhos', value: deals.filter(d => d.stage === DealStage.WON).length },
  ];

  const COLORS = ['#94a3b8', '#64748b', '#0d9488', '#0f766e', '#10b981'];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Dashboard Executivo</h2>
        <p className="text-slate-500 mt-1">Bem-vindo de volta! Aqui está o resumo da sua agência.</p>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Clientes Ativos" 
          value={activeClients.toString()} 
          icon={Users} 
          color="bg-blue-500" 
        />
        <StatCard 
          label="Negócios Abertos" 
          value={openDeals.toString()} 
          icon={Briefcase} 
          color="bg-teal-500" 
        />
        <StatCard 
          label="Valor do Pipeline" 
          value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(pipelineValue)} 
          icon={DollarSign} 
          color="bg-emerald-500" 
        />
        <StatCard 
          label="Tarefas Pendentes" 
          value="12" 
          icon={Clock} 
          color="bg-amber-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Funnel Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Funil de Vendas</h3>
            <TrendingUp className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  width={100}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <AlertCircle className="w-5 h-5 text-rose-500" />
            <h3 className="text-lg font-semibold text-slate-900">Alertas de Atenção</h3>
          </div>
          <div className="space-y-4">
            {alerts.length > 0 ? (
              alerts.map(client => (
                <div key={client.id} className="p-4 bg-rose-50 rounded-xl border border-rose-100">
                  <p className="text-sm font-medium text-rose-900">{client.name}</p>
                  <p className="text-xs text-rose-700 mt-1">
                    Sem contato há {differenceInDays(new Date(), parseISO(client.lastContactDate))} dias
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 italic">Nenhum alerta crítico no momento.</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Atividade Recente</h3>
        <div className="space-y-6">
          {interactions.slice(0, 5).map((interaction, idx) => {
            const client = clients.find(c => c.id === interaction.clientId);
            return (
              <div key={interaction.id} className="flex gap-4">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-slate-500" />
                  </div>
                  {idx !== interactions.slice(0, 5).length - 1 && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-px h-6 bg-slate-200" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {interaction.type} com <span className="text-teal-600">{client?.name}</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{interaction.description}</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-bold">
                    {interaction.date} • Por {interaction.owner}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ElementType;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className={cn("p-2 rounded-lg text-white", color)}>
        <Icon className="w-5 h-5" />
      </div>
      <ArrowUpRight className="w-4 h-4 text-slate-300" />
    </div>
    <p className="text-sm font-medium text-slate-500">{label}</p>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);
