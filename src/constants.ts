import { Client, Deal, DealStage, Interaction, InteractionType, ClientStatus } from './types';
import { subDays, format } from 'date-fns';

const today = new Date();

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'TechFlow Solutions',
    segment: 'Tecnologia',
    owner: 'Ana Silva',
    status: ClientStatus.ACTIVE,
    cnpj: '12.345.678/0001-90',
    website: 'techflow.com',
    size: '50-200 funcionários',
    notes: 'Cliente estratégico para expansão em cloud.',
    lastContactDate: format(subDays(today, 2), 'yyyy-MM-dd'),
    contacts: [
      { id: 'co1', name: 'Roberto Lima', role: 'CTO', email: 'roberto@techflow.com', phone: '(11) 98888-7777' }
    ]
  },
  {
    id: 'c2',
    name: 'Global Logistics',
    segment: 'Logística',
    owner: 'Bruno Costa',
    status: ClientStatus.ACTIVE,
    cnpj: '98.765.432/0001-10',
    website: 'globallog.com',
    size: '500+ funcionários',
    notes: 'Interesse em automação de processos.',
    lastContactDate: format(subDays(today, 20), 'yyyy-MM-dd'), // Alerta! > 15 dias
    contacts: [
      { id: 'co2', name: 'Marta Souza', role: 'Diretora de Ops', email: 'marta@globallog.com', phone: '(11) 97777-6666' }
    ]
  },
  {
    id: 'c3',
    name: 'Green Energy Co',
    segment: 'Energia',
    owner: 'Ana Silva',
    status: ClientStatus.PROSPECT,
    cnpj: '45.678.901/0001-22',
    website: 'greenenergy.io',
    size: '10-50 funcionários',
    notes: 'Foco em marketing de conteúdo.',
    lastContactDate: format(subDays(today, 5), 'yyyy-MM-dd'),
    contacts: [
      { id: 'co3', name: 'Carlos Verde', role: 'Fundador', email: 'carlos@greenenergy.io', phone: '(11) 96666-5555' }
    ]
  }
];

export const MOCK_DEALS: Deal[] = [
  {
    id: 'd1',
    clientId: 'c1',
    name: 'Implementação Cloud ERP',
    value: 45000,
    stage: DealStage.NEGOTIATION,
    owner: 'Ana Silva',
    lastInteractionDate: format(subDays(today, 2), 'yyyy-MM-dd'),
    createdAt: format(subDays(today, 30), 'yyyy-MM-dd'),
  },
  {
    id: 'd2',
    clientId: 'c3',
    name: 'Campanha SEO Q2',
    value: 12000,
    stage: DealStage.PROPOSAL_SENT,
    owner: 'Ana Silva',
    lastInteractionDate: format(subDays(today, 5), 'yyyy-MM-dd'),
    createdAt: format(subDays(today, 10), 'yyyy-MM-dd'),
  },
  {
    id: 'd3',
    clientId: 'c2',
    name: 'Consultoria de Processos',
    value: 28000,
    stage: DealStage.QUALIFIED,
    owner: 'Bruno Costa',
    lastInteractionDate: format(subDays(today, 20), 'yyyy-MM-dd'),
    createdAt: format(subDays(today, 45), 'yyyy-MM-dd'),
  }
];

export const MOCK_INTERACTIONS: Interaction[] = [
  {
    id: 'i1',
    clientId: 'c1',
    type: InteractionType.MEETING,
    date: format(subDays(today, 2), 'yyyy-MM-dd'),
    owner: 'Ana Silva',
    description: 'Reunião técnica para alinhar requisitos do ERP.'
  },
  {
    id: 'i2',
    clientId: 'c3',
    type: InteractionType.EMAIL,
    date: format(subDays(today, 5), 'yyyy-MM-dd'),
    owner: 'Ana Silva',
    description: 'Envio da proposta comercial revisada.'
  }
];
