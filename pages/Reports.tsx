import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, FileText, Calendar } from 'lucide-react';
import { ReportDocType } from '../types';

const COLORS = ['#059669', '#3b82f6', '#f59e0b', '#ef4444'];

const Reports: React.FC = () => {
  const { projects, contacts, ideas } = useApp();
  const [activeYear, setActiveYear] = useState(new Date().getFullYear().toString());
  const [docFilter, setDocFilter] = useState<ReportDocType | 'Todos'>('Todos');

  // Generate years 2013 -> Current
  const currentYear = new Date().getFullYear();
  const years = [];
  for(let y = currentYear; y >= 2013; y--) {
      years.push(y.toString());
  }

  // Mock data derivation
  const statusData = [
    { name: 'Ativo', value: projects.filter(p => p.status === 'Ativo').length },
    { name: 'Concluído', value: projects.filter(p => p.status === 'Concluído').length },
    { name: 'Em Andamento', value: projects.filter(p => p.status === 'Em Andamento').length },
    { name: 'Pendente', value: projects.filter(p => p.status === 'Pendente').length },
  ];

  const contactTypeData = [
    { name: 'Parceiros', value: contacts.filter(c => c.type === 'Parceiro').length },
    { name: 'Voluntários', value: contacts.filter(c => c.type === 'Voluntário').length },
    { name: 'Outros', value: contacts.filter(c => c.type !== 'Parceiro' && c.type !== 'Voluntário').length },
  ];
  
  // Mock Reports Data
  const mockReports = [
      { id: 1, title: 'Relatório Anual 2023', year: '2023', type: 'Relatório Final' },
      { id: 2, title: 'TEP - Reforma Escola', year: '2023', type: 'TEP' },
      { id: 3, title: 'TAP - Horta', year: '2023', type: 'TAP' },
      { id: 4, title: 'Congresso Nacional 2022', year: '2022', type: 'Relatório de Congresso' },
  ];

  const filteredReports = mockReports.filter(r => 
      r.year === activeYear && (docFilter === 'Todos' || r.type === docFilter)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Relatórios & Estatísticas</h2>
        <button className="flex items-center space-x-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors">
            <Download size={16} />
            <span>Exportar Tudo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Status Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Status dos Projetos</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={statusData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="value" fill="#059669" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Contact Types Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Distribuição de Contatos</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={contactTypeData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {contactTypeData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
      
      {/* Annual Reports Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between flex-wrap gap-4">
              <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                  <FileText size={20} /> Documentos e Relatórios
              </h3>
              
              <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Filtrar:</span>
                  <select 
                    className="border border-gray-200 rounded px-2 py-1 text-sm outline-none"
                    value={docFilter}
                    onChange={(e) => setDocFilter(e.target.value as any)}
                  >
                      <option value="Todos">Todos os Tipos</option>
                      <option value="TEP">TEP</option>
                      <option value="TAP">TAP</option>
                      <option value="Relatório Final">Relatório Final</option>
                      <option value="Relatório de Congresso">Congresso</option>
                  </select>
              </div>
          </div>
          
          <div className="flex border-b border-gray-100 overflow-x-auto custom-scrollbar">
              {years.map(year => (
                  <button 
                    key={year}
                    onClick={() => setActiveYear(year)}
                    className={`px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                        activeYear === year 
                        ? 'border-b-2 border-esf-600 text-esf-700 bg-esf-50' 
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                      {year}
                  </button>
              ))}
          </div>

          <div className="p-6">
              {filteredReports.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredReports.map(report => (
                          <div key={report.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow flex items-start justify-between bg-gray-50">
                              <div>
                                  <div className="flex items-center gap-2 mb-1">
                                      <FileText size={16} className="text-esf-600" />
                                      <span className="font-semibold text-gray-800">{report.title}</span>
                                  </div>
                                  <div className="flex gap-2">
                                     <span className="text-xs bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-500">{report.type}</span>
                                     <span className="text-xs bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-500">{report.year}</span>
                                  </div>
                              </div>
                              <button className="text-gray-400 hover:text-gray-600"><Download size={18} /></button>
                          </div>
                      ))}
                  </div>
              ) : (
                  <div className="text-center py-12 text-gray-400">
                      Nenhum relatório encontrado para {activeYear} com o filtro selecionado.
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default Reports;