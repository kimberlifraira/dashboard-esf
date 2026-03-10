import React from 'react';
import { 
  LayoutDashboard, 
  UserPlus, 
  FolderPlus, 
  Map, 
  Users, 
  Lightbulb, 
  History, 
  FileBarChart, 
  Settings, 
  LogOut,
  UserCheck,
  Target,
  Shield
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { logout, settings, currentUser } = useApp();

  return (
    <aside className="w-64 bg-esf-900 border-r border-esf-800 h-screen fixed left-0 top-0 flex flex-col shadow-xl z-50 text-white">
      {/* Header / Brand */}
      <div className="p-6 flex flex-col items-center justify-center border-b border-esf-800 bg-esf-800">
        <div className="mb-3 transform hover:scale-105 transition-transform duration-300">
             {settings.logoUrl ? (
                 <img src={settings.logoUrl} alt="Logo" className="w-20 h-20 object-contain rounded-xl bg-white p-1" />
             ) : (
                <div className="bg-white text-esf-900 p-4 rounded-xl shadow-lg">
                    <Users size={32} />
                </div>
             )}
        </div>
        <h1 className="font-bold text-lg leading-tight text-center tracking-wide mt-2">
            {settings.organizationName.split(' ')[0]}<br/>
            <span className="font-light text-sm text-esf-200">{settings.organizationName.split(' ').slice(1).join(' ')}</span>
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
        <div className="mb-2 px-4 text-xs font-bold text-esf-400 uppercase tracking-widest">
            Visão Geral
        </div>
        <SidebarItem id="dashboard" label="Dashboard" icon={LayoutDashboard} activeTab={activeTab} setActiveTab={setActiveTab} />
        <SidebarItem id="mapping" label="Mapeamento" icon={Map} activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <div className="mt-8 mb-2 px-4 text-xs font-bold text-esf-400 uppercase tracking-widest">
            Gestão
        </div>
        <SidebarItem id="contacts" label="Lista de Contatos" icon={Users} activeTab={activeTab} setActiveTab={setActiveTab} />
        <SidebarItem id="prospecting" label="Prospecção" icon={Target} activeTab={activeTab} setActiveTab={setActiveTab} />
        <SidebarItem id="ideas" label="Captação de Ideias" icon={Lightbulb} activeTab={activeTab} setActiveTab={setActiveTab} />
        <SidebarItem id="history" label="Histórico de Projetos" icon={History} activeTab={activeTab} setActiveTab={setActiveTab} />
        <SidebarItem id="members" label="Membros da Equipe" icon={UserCheck} activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="mt-8 mb-2 px-4 text-xs font-bold text-esf-400 uppercase tracking-widest">
            Cadastros
        </div>
        <SidebarItem id="new-contact" label="Novo Contato" icon={UserPlus} activeTab={activeTab} setActiveTab={setActiveTab} />
        <SidebarItem id="new-project" label="Novo Projeto" icon={FolderPlus} activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="mt-8 mb-2 px-4 text-xs font-bold text-esf-400 uppercase tracking-widest">
            Sistema
        </div>
        <SidebarItem id="reports" label="Relatórios" icon={FileBarChart} activeTab={activeTab} setActiveTab={setActiveTab} />
        <SidebarItem id="profile-manager" label="Gestão de Acesso" icon={Shield} activeTab={activeTab} setActiveTab={setActiveTab} />
        <SidebarItem id="settings" label="Configurações" icon={Settings} activeTab={activeTab} setActiveTab={setActiveTab} />
      </nav>

      {/* User Footer */}
      <div className="p-4 border-t border-esf-800 bg-esf-800 bg-opacity-50">
        <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-8 h-8 rounded-full bg-esf-500 flex items-center justify-center text-xs font-bold">
                {currentUser?.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{currentUser?.name}</p>
                <p className="text-xs text-esf-300 truncate">{currentUser?.role}</p>
            </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg bg-red-500 bg-opacity-10 text-red-300 hover:bg-red-500 hover:text-white transition-all duration-300"
        >
          <LogOut size={16} />
          <span className="text-sm font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
};

const SidebarItem = ({ id, label, icon: Icon, activeTab, setActiveTab }: any) => (
    <button
        onClick={() => setActiveTab(id)}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 mb-1 ${
        activeTab === id 
            ? 'bg-esf-600 text-white font-semibold shadow-lg' 
            : 'text-esf-100 hover:bg-esf-800 hover:text-white'
        }`}
    >
        <Icon size={20} className={activeTab === id ? 'text-white' : 'text-esf-300'} />
        <span>{label}</span>
    </button>
);

export default Sidebar;