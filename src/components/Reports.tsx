import React, { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  Filter, 
  TrendingUp, 
  Users, 
  Target,
  PieChart as PieChartIcon,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Deal, Client, Interaction, DealStage, cn } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';

interface ReportsProps {
  deals: Deal[];
  clients: Client[];
  interactions: Interaction[];
}

export const Reports: React.FC<ReportsProps> = ({ deals, clients, interactions }) => {
  const [period, setPeriod] = useState('Este Mês');

  // Pipeline Metrics
  const totalValue = deals.reduce((acc, d) => acc + d.value, 0);
  const wonDeals = deals.filter(d => d.stage === DealStage.WON);
  const lostDeals = deals.filter(d => d.stage === DealStage.LOST);
  const conversionRate = deals.length > 0 ? (wonDeals.length / (wonDeals.length + lostDeals.length || 1)) * 100 : 0;

  const stageData = Object.values(DealStage).map(stage => ({
    name: stage,
    value: deals.filter(d => d.stage === stage).reduce((acc, d) => acc + d.value, 0)
  }));

  // Performance by Owner
  const owners = Array.from(new Set(deals.map(d => d.owner)));
  const performanceData = owners.map(owner => {
    const ownerDeals = deals.filter(d => d.owner === owner);
    return {
      name: owner,
      total: ownerDeals.reduce((acc, d) => acc + d.value, 0),
      won: ownerDeals.filter(d => d.stage === DealStage.WON).reduce((acc, d) => acc + d.value, 0)
    };
  });

  const COLORS = ['#0d9488', '#0f766e', '#14b8a6', '#2dd4bf', '#99f6e4', '#f1f5f9'];

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Relatórios e Métricas</h2>
          <p className="text-slate-500 mt-1">Analise a performance comercial e saúde da base de clientes.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 shadow-sm">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              className="text-sm font-medium text-slate-600 outline-none"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option>Este Mês</option>
              <option>Este Trimestre</option>
              <option>Este Ano</option>
            </select>
          </div>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
            <Download className="w-4 h-4" />
            Exportar
          </button>
        </div>
      </header>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard 
          label="Taxa de Conversão" 
          value={`${conversionRate.toFixed(1)}%`} 
          trend="+2.4%" 
          trendUp={true}
          icon={Target}
        />
        <KpiCard 
          label="Ticket Médio" 
          value={new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalValue / (deals.length || 1))} 
          trend="-1.2%" 
          trendUp={false}
          icon={TrendingUp}
        />
        <KpiCard 
          label="Novos Clientes" 
          value={clients.filter(c => c.status === 'Ativo').length.toString()} 
          trend="+4" 
          trendUp={true}
          icon={Users}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pipeline Value by Stage */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Valor por Etapa do Pipeline</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10 }}
                  tickFormatter={(val) => `R$ ${val/1000}k`}
                />
                <Tooltip 
                  formatter={(val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance by Owner */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Performance por Responsável</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="total" name="Total em Negociação" fill="#94a3b8" radius={[0, 4, 4, 0]} barSize={20} />
                <Bar dataKey="won" name="Total Ganho" fill="#0d9488" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Distribution by Segment */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Clientes por Segmento</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={Array.from(new Set(clients.map(c => c.segment))).map(seg => ({
                    name: seg,
                    value: clients.filter(c => c.segment === seg).length
                  }))}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {clients.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Stats */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Evolução de Conversão</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[
                { month: 'Jan', rate: 12 },
                { month: 'Fev', rate: 15 },
                { month: 'Mar', rate: conversionRate },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="rate" stroke="#0d9488" strokeWidth={3} dot={{ fill: '#0d9488', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const KpiCard: React.FC<{ label: string; value: string; trend: string; trendUp: boolean; icon: any }> = ({ label, value, trend, trendUp, icon: Icon }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
        <Icon className="w-5 h-5" />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
        trendUp ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
      )}>
        {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {trend}
      </div>
    </div>
    <p className="text-sm font-medium text-slate-500">{label}</p>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);
