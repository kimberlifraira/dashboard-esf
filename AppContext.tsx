import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppState, Contact, Project, Idea, Member, Settings, UserProfile } from '../types';

interface AppContextType extends AppState {
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  switchProfile: (userId: string) => void;
  
  // User Management
  addUser: (user: UserProfile) => void;
  updateUser: (user: UserProfile) => void;
  deleteUser: (id: string) => void;
  
  // Contacts CRUD
  addContact: (contact: Contact) => void;
  updateContact: (contact: Contact) => void;
  deleteContact: (id: string) => void;

  // Projects CRUD
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  updateProjectStatus: (id: string, status: Project['status']) => void;

  // Members CRUD
  addMember: (member: Member) => void;
  updateMember: (member: Member) => void;
  deleteMember: (id: string) => void;

  addIdea: (idea: Idea) => void;
  
  // Dashboard Actions
  updateCallsMade: (count: number) => void;

  updateSettings: (settings: Partial<Settings>) => void;
  updateCurrentUserProfile: (user: Partial<UserProfile>) => void;
}

// Master Profile Created Automatically
const masterUser: UserProfile = {
    id: 'master-1',
    name: 'Admin Principal',
    email: 'admin@esf.org',
    password: '123', // Senha atualizada para 123
    role: 'Master',
    avatar: 'https://ui-avatars.com/api/?name=ESF&background=1d734b&color=fff'
};

const defaultState: AppState = {
  currentUser: null,
  isAuthenticated: false,
  users: [masterUser], // Initialize with Master
  callsMade: 127,
  settings: {
    organizationName: 'ESF Núcleo Limeira',
    hqLocation: { lat: -22.564, lng: -47.401, address: 'Sede Centro' },
    logoUrl: null
  },
  contacts: [
    {
      id: '1',
      name: 'João Silva',
      role: 'Diretor',
      phone: '(19) 99999-1234',
      email: 'joao@escola.com',
      whatsapp: '(19) 99999-1234',
      location: { lat: -22.564, lng: -47.401, address: 'Centro, Limeira - SP', cep: '13480-000' },
      notes: 'Diretor da escola municipal.',
      type: 'Parceiro',
      category: 'Escolas',
      prospectingStatus: 'Ideia captada',
      responsibleMember: 'Pedro Santos',
      lastContactDate: '2023-10-15',
      projectsInvolved: ['Reforma Escola Municipal'],
      avatar: 'https://ui-avatars.com/api/?name=Joao+Silva&background=random'
    },
    {
      id: '2',
      name: 'Maria Oliveira',
      role: 'Gerente',
      phone: '(19) 98888-5678',
      email: 'maria@ubs.com',
      whatsapp: '(19) 98888-5678',
      location: { lat: -22.570, lng: -47.410, address: 'Vila Rocha, Limeira - SP', cep: '13481-000' },
      notes: 'Possível parceria para saúde.',
      type: 'Stakeholder',
      category: 'UBS',
      prospectingStatus: 'Em negociação',
      responsibleMember: 'Ana Lima',
      lastContactDate: '2023-11-20',
      projectsInvolved: [],
      avatar: 'https://ui-avatars.com/api/?name=Maria+Oliveira&background=random'
    }
  ],
  projects: [
    {
      id: '1',
      name: 'Reforma Escola Municipal',
      manager: 'Pedro Santos',
      assessors: ['Ana Lima'],
      location: { lat: -22.550, lng: -47.390, address: 'Jd. Aeroporto' },
      reason: 'Melhoria estrutural',
      description: 'Reforma do telhado e pintura das salas.',
      startDate: '2023-10-01',
      endDate: '2024-02-01',
      status: 'Em Andamento',
      type: 'PA',
      isAwarded: false,
      team: ['Ana', 'Carlos'],
      axis: 'Infraestrutura e Assistência Básica',
      documents: [{ name: 'Planta Baixa.pdf', url: '#' }],
      logoUrl: null
    },
    {
      id: '2',
      name: 'Horta Comunitária',
      manager: 'Ana Lima',
      assessors: ['Pedro Santos'],
      location: { lat: -22.580, lng: -47.420, address: 'Bairro dos Pires' },
      reason: 'Sustentabilidade',
      description: 'Criação de horta para a comunidade local.',
      startDate: '2023-11-15',
      endDate: '2024-05-15',
      status: 'Ativo',
      type: 'Ação Pontual',
      isAwarded: true,
      team: ['Pedro', 'Julia'],
      axis: 'Sustentabilidade',
      documents: [],
      logoUrl: null
    }
  ],
  ideas: [
    {
      id: '1',
      title: 'Captação de Água de Chuva',
      description: 'Implementar cisternas em comunidades carentes.',
      category: 'Sustentabilidade',
      originCategory: 'Escolas',
      suggestedBy: 'João Silva',
      status: 'Em Análise'
    },
    {
        id: '2',
        title: 'Gestão de Resíduos',
        description: 'Projeto de reciclagem.',
        category: 'Sustentabilidade',
        originCategory: 'UBS',
        suggestedBy: 'Maria Oliveira',
        status: 'Aprovada'
    }
  ],
  members: [
    { 
      id: '1', 
      name: 'Pedro Santos', 
      currentRole: 'Diretor de Projetos',
      previousRole: 'Assessor de Projetos',
      department: 'Projetos', 
      status: 'Ativo',
      projectsManaged: ['Reforma Escola Municipal'],
      pastProjects: ['Casa Sustentável'],
      writtenDocuments: ['Manual de Obras'],
      email: 'pedro@esf.org',
      phone: '(19) 99999-9999'
    },
    { 
      id: '2', 
      name: 'Ana Lima', 
      currentRole: 'Assessora', 
      department: 'Projetos', 
      status: 'Ativo',
      projectsManaged: ['Horta Comunitária'],
      pastProjects: [],
      writtenDocuments: [],
      email: 'ana@esf.org',
      phone: '(19) 88888-8888'
    }
  ]
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(defaultState);

  const login = (email: string, pass: string) => {
    const foundUser = state.users.find(u => u.email === email && u.password === pass);
    if (foundUser) {
        setState((prev) => ({
            ...prev,
            isAuthenticated: true,
            currentUser: foundUser
        }));
        return true;
    }
    return false;
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false, currentUser: null }));
  };

  const switchProfile = (userId: string) => {
      const user = state.users.find(u => u.id === userId);
      if(user) {
          setState(prev => ({ ...prev, currentUser: user }));
      }
  };

  // User Management
  const addUser = (user: UserProfile) => {
      setState(prev => ({ ...prev, users: [...prev.users, user] }));
  };

  const updateUser = (user: UserProfile) => {
      setState(prev => ({ 
          ...prev, 
          users: prev.users.map(u => u.id === user.id ? user : u),
          currentUser: prev.currentUser?.id === user.id ? user : prev.currentUser
      }));
  };

  const deleteUser = (id: string) => {
      setState(prev => ({ ...prev, users: prev.users.filter(u => u.id !== id) }));
  };

  // Contacts
  const addContact = (contact: Contact) => {
    setState((prev) => ({ ...prev, contacts: [...prev.contacts, contact] }));
  };
  const updateContact = (contact: Contact) => {
    setState((prev) => ({ ...prev, contacts: prev.contacts.map(c => c.id === contact.id ? contact : c) }));
  };
  const deleteContact = (id: string) => {
    setState((prev) => ({ ...prev, contacts: prev.contacts.filter(c => c.id !== id) }));
  };

  // Projects
  const addProject = (project: Project) => {
    setState((prev) => ({ ...prev, projects: [...prev.projects, project] }));
  };
  const updateProject = (project: Project) => {
    setState((prev) => ({ ...prev, projects: prev.projects.map(p => p.id === project.id ? project : p) }));
  };
  const deleteProject = (id: string) => {
    setState((prev) => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
  };
  const updateProjectStatus = (id: string, status: Project['status']) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, status } : p)
    }));
  };

  // Members
  const addMember = (member: Member) => {
    setState((prev) => ({ ...prev, members: [...prev.members, member] }));
  };
  const updateMember = (member: Member) => {
    setState((prev) => ({ ...prev, members: prev.members.map(m => m.id === member.id ? member : m) }));
  };
  const deleteMember = (id: string) => {
    setState((prev) => ({ ...prev, members: prev.members.filter(m => m.id !== id) }));
  };

  // General
  const addIdea = (idea: Idea) => {
    setState((prev) => ({ ...prev, ideas: [...prev.ideas, idea] }));
  };

  const updateCallsMade = (count: number) => {
    setState((prev) => ({ ...prev, callsMade: count }));
  };

  const updateSettings = (settings: Partial<Settings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...settings } }));
  };

  const updateCurrentUserProfile = (user: Partial<UserProfile>) => {
    if (!state.currentUser) return;
    updateUser({ ...state.currentUser, ...user });
  };

  return (
    <AppContext.Provider value={{
      ...state,
      login,
      logout,
      switchProfile,
      addUser, updateUser, deleteUser,
      addContact, updateContact, deleteContact,
      addProject, updateProject, deleteProject, updateProjectStatus,
      addMember, updateMember, deleteMember,
      addIdea,
      updateCallsMade,
      updateSettings,
      updateCurrentUserProfile
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};