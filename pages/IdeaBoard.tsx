import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProjectAxis, Idea } from '../types';
import { Lightbulb, Plus, CheckCircle, Clock, XCircle } from 'lucide-react';

const IdeaBoard: React.FC = () => {
  const { ideas, addIdea } = useApp();
  const [activeTab, setActiveTab] = useState<ProjectAxis | 'Todas'>('Todas');
  const [showModal, setShowModal] = useState(false);

  const axes: ProjectAxis[] = [
    'Sustentabilidade',
    'Gestão e Empreendedorismo',
    'Educacional',
    'Infraestrutura e Assistência Básica'
  ];

  const filteredIdeas = activeTab === 'Todas' ? ideas : ideas.filter(i => i.category === activeTab);

  const [newIdea, setNewIdea] = useState<Partial<Idea>>({
      title: '',
      description: '',
      category: 'Sustentabilidade',
      suggestedBy: '',
      status: 'Em Análise'
  });

  const handleSave = () => {
      if(newIdea.title && newIdea.category) {
          addIdea({ ...newIdea, id: Date.now().toString() } as Idea);
          setShowModal(false);
          setNewIdea({ title: '', description: '', category: 'Sustentabilidade', suggestedBy: '', status: 'Em Análise' });
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Banco de Ideias</h2>
            <p className="text-gray-500 text-sm">Gerenciamento por Eixos de Atuação</p>
        </div>
        <button 
            onClick={() => setShowModal(true)}
            className="flex items-center space-x-2 bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition-colors shadow-sm"
        >
            <Plus size={18} />
            <span>Nova Ideia</span>
        </button>
      </div>

      {/* Tabs / Filters */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-gray-200">
        <button
            onClick={() => setActiveTab('Todas')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'Todas' ? 'bg-gray-800 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
        >
            Todas
        </button>
        {axes.map(axis => (
            <button
                key={axis}
                onClick={() => setActiveTab(axis)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    activeTab === axis 
                    ? 'bg-esf-50 text-esf-700 border-esf-200 ring-1 ring-esf-200' 
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
            >
                {axis}
            </button>
        ))}
      </div>

      {/* Kanban-ish List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIdeas.map(idea => (
            <div key={idea.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col h-full hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${
                        idea.category === 'Sustentabilidade' ? 'bg-green-100 text-green-800' :
                        idea.category === 'Educacional' ? 'bg-blue-100 text-blue-800' :
                        idea.category === 'Gestão e Empreendedorismo' ? 'bg-purple-100 text-purple-800' :
                        'bg-orange-100 text-orange-800'
                    }`}>
                        {idea.category}
                    </span>
                    {idea.status === 'Aprovada' && <CheckCircle size={18} className="text-green-500" />}
                    {idea.status === 'Em Análise' && <Clock size={18} className="text-amber-500" />}
                    {idea.status === 'Descartada' && <XCircle size={18} className="text-red-500" />}
                </div>
                
                <h3 className="font-bold text-gray-800 mb-2">{idea.title}</h3>
                <p className="text-sm text-gray-600 mb-4 flex-grow">{idea.description}</p>
                
                <div className="pt-4 border-t border-gray-50 flex justify-between items-center text-xs text-gray-500">
                    <span>Sugerido por: {idea.suggestedBy}</span>
                    <span className="font-medium">{idea.status}</span>
                </div>
            </div>
        ))}
      </div>

      {/* Modal Nova Ideia */}
      {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
                  <h3 className="text-xl font-bold text-gray-800">Cadastrar Nova Ideia</h3>
                  
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                      <input type="text" className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-esf-500" 
                        value={newIdea.title} onChange={e => setNewIdea({...newIdea, title: e.target.value})} />
                  </div>
                  
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Eixo de Atuação</label>
                      <select className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-esf-500"
                        value={newIdea.category} onChange={e => setNewIdea({...newIdea, category: e.target.value as any})}>
                          {axes.map(a => <option key={a} value={a}>{a}</option>)}
                      </select>
                  </div>

                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                      <textarea className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-esf-500" rows={3}
                        value={newIdea.description} onChange={e => setNewIdea({...newIdea, description: e.target.value})}></textarea>
                  </div>

                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Sugerido Por</label>
                      <input type="text" className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-esf-500" 
                        value={newIdea.suggestedBy} onChange={e => setNewIdea({...newIdea, suggestedBy: e.target.value})} />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                      <button onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                      <button onClick={handleSave} className="px-4 py-2 bg-esf-600 text-white rounded-lg hover:bg-esf-700">Salvar Ideia</button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default IdeaBoard;