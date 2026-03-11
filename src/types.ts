import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export enum DealStage {
  LEAD = 'Lead',
  QUALIFIED = 'Qualificado',
  PROPOSAL_SENT = 'Proposta Enviada',
  NEGOTIATION = 'Negociação',
  WON = 'Fechado (Ganho)',
  LOST = 'Fechado (Perdido)',
}

export enum InteractionType {
  MEETING = 'Reunião',
  EMAIL = 'E-mail',
  CALL = 'Ligação',
  PROPOSAL = 'Proposta',
}

export enum ClientStatus {
  ACTIVE = 'Ativo',
  INACTIVE = 'Inativo',
  PROSPECT = 'Prospecto',
}

export interface Contact {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
}

export interface Interaction {
  id: string;
  clientId: string;
  type: InteractionType;
  date: string;
  owner: string;
  description: string;
}

export interface Deal {
  id: string;
  clientId: string;
  name: string;
  value: number;
  stage: DealStage;
  owner: string;
  lastInteractionDate: string;
  createdAt: string;
  lossReason?: string;
}

export interface Client {
  id: string;
  name: string;
  segment: string;
  owner: string;
  status: ClientStatus;
  cnpj: string;
  website: string;
  size: string;
  notes: string;
  contacts: Contact[];
  lastContactDate: string;
}

export type View = 'dashboard' | 'pipeline' | 'clients' | 'reports';
