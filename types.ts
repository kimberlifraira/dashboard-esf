export type Status = 'Ativo' | 'Em Andamento' | 'Concluído' | 'Pendente' | 'Arquivado';
export type IdeaStatus = 'Em Análise' | 'Aprovada' | 'Descartada';
export type ProjectAxis = 'Sustentabilidade' | 'Gestão e Empreendedorismo' | 'Educacional' | 'Infraestrutura e Assistência Básica';
export type ProjectType = 'PA' | 'PFA' | 'Ação Pontual' | 'Outro';
export type MemberDepartment = 'Presidência' | 'Vice-Presidência' | 'Projetos' | 'Marketing' | 'Gestão de Pessoas' | 'Financeiro';

// Novas categorias de Contato
export type ContactCategory = 'Interna' | 'Professores' | 'Escolas' | 'Creches' | 'ORGs' | 'Empreendimentos' | 'UBS' | 'Outro';
export type ProspectingStatus = 'Não atendeu' | 'Improdutivo' | 'Não será feito' | 'Ideia captada' | 'Pendente' | 'Em negociação';

// Tipos de Relatório
export type ReportDocType = 'TEP' | 'TAP' | 'Relatório Final' | 'Relatório de Congresso' | 'Outro';

export interface Location {
  lat: number;
  lng: number;
  address: string;
  cep?: string; // Added CEP
}

export interface Settings {
  organizationName: string;
  hqLocation: Location;
  logoUrl: string | null;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  password?: string; // In a real app, never store plain text.
  avatar?: string;
  role: 'Master' | 'Padrão';
}

export interface Contact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  whatsapp: string;
  location: Location;
  notes: string;
  type: 'Parceiro' | 'Voluntário' | 'Stakeholder'; // General classification
  category: ContactCategory; // Specific origin (Escola, UBS...)
  
  // Prospecting Fields
  responsibleMember?: string;
  lastContactDate?: string;
  prospectingStatus: ProspectingStatus;
  
  // Stakeholder Fields
  projectsInvolved?: string[]; // Projetos que o stakeholder participou

  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  manager: string;
  assessors: string[];
  location: Location;
  reason: string;
  description: string;
  startDate: string;
  endDate: string;
  status: Status;
  type: ProjectType;
  isAwarded: boolean;
  team: string[];
  axis?: ProjectAxis; 
  documents?: { name: string; url: string }[];
  logoUrl?: string;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: ProjectAxis;
  originCategory?: ContactCategory; // To link with dashboard chart
  suggestedBy: string;
  status: IdeaStatus;
}

export interface Member {
  id: string;
  name: string;
  department: MemberDepartment;
  status: 'Ativo' | 'Inativo';
  
  // Roles
  currentRole: string;
  previousRole?: string;

  // History
  projectsManaged: string[]; // Projetos que gerenciou
  pastProjects: string[]; // Projetos que participou (equipe)
  writtenDocuments: string[];
  
  avatar?: string;
  email?: string;
  phone?: string;
}

export interface AppState {
  currentUser: UserProfile | null;
  users: UserProfile[]; // List of all profiles
  settings: Settings;
  contacts: Contact[];
  projects: Project[];
  ideas: Idea[];
  members: Member[];
  callsMade: number;
  isAuthenticated: boolean;
}