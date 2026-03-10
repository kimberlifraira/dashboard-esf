import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Users, PhoneOutgoing, Lightbulb, Briefcase, Plus, Minus } from 'lucide-react';
import StatCard from '../components/StatCard';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  navigateTo: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ navigateTo }) => {
  const { contacts, projects, ideas, callsMade, updateCallsMade } = useApp();
  const activeProjects = projects.filter(p => p.status === 'Ativo' || p.status === 'Em Andamento').length;

  // Background Carousel Logic
  const images = [
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1600'
  ];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Ideas Distribution Data
  const categories = ['Interna', 'Professores', 'Escolas', 'Creches', 'ORGs', 'Empreendimentos', 'UBS'];
  const ideaData = categories.map(cat => ({
      name: cat,
      value: ideas.filter(i => i.originCategory === cat).length
  })).filter(d => d.value > 0);

  // Add "Outros" if needed
  const otherIdeas = ideas.filter(i => !i.originCategory || !categories.includes(i.originCategory as string)).length;
  if(otherIdeas > 0) ideaData.push({ name: 'Outros', value: otherIdeas });

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

  return (
    <div className="space-y-6 relative">
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl opacity-10 -m-6 pointer-events-none">
          {images.map((img, idx) => (
              <div 
                key={idx}
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${idx === currentImage ? 'opacity-100' : 'opacity-0'}`}
                style={{ backgroundImage: `url(${img})` }}
              ></div>
          ))}
      </div>

      <div className="relative z-10 space-y-6">
        <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Visão Geral</h2>
            <div className="flex space-x-3">
            <button 
                onClick={() => navigateTo('new-contact')}
                className="flex items-center space-x-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 shadow-sm transition-colors"
            >
                <Plus size={16} />
                <span>Novo Contato</span>
            </button>
            <button 
                onClick={() => navigateTo('new-project')}
                className="flex items-center space-x-2 bg-esf-600 text-white px-4 py-2 rounded-lg hover:bg-esf-700 shadow-sm transition-colors shadow-esf-200"
            >
                <Plus size={16} />
                <span>Novo Projeto</span>
            </button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
                title="Total de Contatos" 
                value={contacts.length} 
                icon={Users} 
                color="text-blue-600" 
                trend="+4 novos este mês"
            />
            
            {/* Editable Calls Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow relative">
                 <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-500 text-sm font-medium">Ligações Realizadas</h3>
                    <div className="p-2 rounded-lg bg-indigo-50">
                        <PhoneOutgoing className="text-indigo-600" size={20} />
                    </div>
                </div>
                <div className="flex items-end justify-between">
                    <div>
                        <span className="text-3xl font-bold text-gray-800">{callsMade}</span>
                        <p className="text-xs text-green-500 mt-1">Editável</p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => updateCallsMade(Math.max(0, callsMade - 1))} className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600"><Minus size={14} /></button>
                        <button onClick={() => updateCallsMade(callsMade + 1)} className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600"><Plus size={14} /></button>
                    </div>
                </div>
            </div>

            <StatCard 
                title="Ideias Captadas" 
                value={ideas.length} 
                icon={Lightbulb} 
                color="text-amber-500" 
                trend="2 em análise"
            />
            <StatCard 
                title="Projetos Ativos" 
                value={activeProjects} 
                icon={Briefcase} 
                color="text-esf-600" 
                trend="Dentro do prazo"
            />
        </div>

        {/* Ideas Distribution Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Distribuição das Ideias Captadas (Origem)</h3>
            <div className="h-[350px] w-full">
                {ideaData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={ideaData}
                                cx="50%"
                                cy="50%"
                                innerRadius={80}
                                outerRadius={120}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                                label
                            >
                                {ideaData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center text-gray-400">
                        Nenhuma ideia captada ainda para exibir gráfico.
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;