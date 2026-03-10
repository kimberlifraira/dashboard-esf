import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Users, FileText, PlusCircle, ChevronDown, ChevronUp, Award, Filter, Briefcase } from 'lucide-react';
import { Project, ProjectType } from '../types';

const ProjectHistory: React.FC = () => {
  const { projects, addProject } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Filters
  const [filterYear, setFilterYear] = useState<string>('Todos');
  const [filterType, setFilterType] = useState<string>('Todos');
  const [filterAwarded, setFilterAwarded] = useState<boolean>(false);

  // Extract available years from projects
  const years = Array.from(new Set(projects.map(p => p.startDate ? p.startDate.split('-')[0] : 'N/A'))).sort().reverse();

  // Apply Filters
  const filteredProjects = projects.filter(p => {
      const pYear = p.startDate ? p.startDate.split('-')[0] : 'N/A';
      const matchYear = filterYear === 'Todos' || pYear === filterYear;
      const matchType = filterType === 'Todos' || p.type === filterType;
      const matchAward = !filterAwarded || p.isAwarded;
      return matchYear && matchType && matchAward;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Histórico de Projetos</h2>
            <p className="text-gray-500 text-sm">Registro completo de atividades da ESF</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 text-gray-600">
              <Filter size={18} />
              <span className="text-sm font-medium">Filtrar por:</span>
          </div>
          
          <select 
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-gray-50 outline-none focus:ring-1 focus:ring-esf-500"
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
          >
              <option value="Todos">Todos os Anos</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>

          <select 
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-gray-50 outline-none focus:ring-1 focus:ring-esf-500"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
              <option value="Todos">Todos os Tipos</option>
              <option value="PA">Projeto Anual (PA)</option>
              <option value="PFA">Projeto Final (PFA)</option>
              <option value="Ação Pontual">Ação Pontual</option>
          </select>

          <button 
             onClick={() => setFilterAwarded(!filterAwarded)}
             className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                 filterAwarded 
                 ? 'bg-amber-50 border-amber-200 text-amber-700' 
                 : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
             }`}
          >
              <Award size={16} className={filterAwarded ? 'text-amber-500' : 'text-gray-400'} />
              <span>Apenas Premiados</span>
          </button>
      </div>

      <div className="space-y-4">
        {filteredProjects.length > 0 ? filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div 
                    className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                >
                    <div className="flex items-center gap-4">
                        {/* Logo or Placeholder */}
                        <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                            {project.logoUrl ? (
                                <img src={project.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                            ) : (
                                <Briefcase size={20} className="text-gray-400" />
                            )}
                        </div>
                        
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="font-bold text-gray-800">{project.name}</h3>
                                {project.isAwarded && (
                                    <div title="Projeto Premiado">
                                        <Award size={16} className="text-amber-500" />
                                    </div>
                                )}
                            </div>
                            <div className="text-xs text-gray-500 flex items-center gap-3">
                                <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-600 font-medium">{project.type}</span>
                                <span className="flex items-center gap-1"><Calendar size={12} /> {project.startDate ? project.startDate.split('-')[0] : 'N/A'}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                         <span className={`text-xs px-2 py-1 rounded-full ${project.status === 'Concluído' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                             {project.status}
                         </span>
                         {expandedId === project.id ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                    </div>
                </div>

                {expandedId === project.id && (
                    <div className="p-6 bg-gray-50 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-2">
                        <div>
                            <h4 className="font-semibold text-sm text-gray-700 mb-2 flex items-center gap-2">
                                <FileText size={16} /> Descrição
                            </h4>
                            <p className="text-sm text-gray-600 mb-4">{project.description}</p>
                            {project.reason && (
                                <p className="text-xs text-gray-500"><strong>Justificativa:</strong> {project.reason}</p>
                            )}
                        </div>
                        <div>
                            <h4 className="font-semibold text-sm text-gray-700 mb-2 flex items-center gap-2">
                                <Users size={16} /> Equipe Técnica (Assessores)
                            </h4>
                            <div className="mb-4">
                                <p className="text-xs font-semibold text-gray-500 mb-1">Responsável:</p>
                                <span className="text-sm text-gray-800">{project.manager}</span>
                            </div>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.assessors && project.assessors.length > 0 ? project.assessors.map((member, idx) => (
                                    <span key={idx} className="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-gray-600">
                                        {member}
                                    </span>
                                )) : <span className="text-xs text-gray-400">Sem assessores registrados</span>}
                            </div>
                            
                            <h4 className="font-semibold text-sm text-gray-700 mb-2">Documentos Produzidos</h4>
                            <div className="text-xs text-gray-500">
                                {project.documents && project.documents.length > 0 ? (
                                    <ul className="list-disc pl-4 space-y-1">
                                        {project.documents.map((doc, i) => (
                                            <li key={i}><a href={doc.url} className="text-blue-600 hover:underline">{doc.name}</a></li>
                                        ))}
                                    </ul>
                                ) : (
                                    <span className="italic">Nenhum documento anexado.</span>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        )) : (
            <div className="text-center py-10 text-gray-400">
                Nenhum projeto encontrado com esses filtros.
            </div>
        )}
      </div>
    </div>
  );
};

export default ProjectHistory;