import React from 'react';
import { useApp } from '../context/AppContext';
import { ProspectingStatus } from '../types';

const Prospecting: React.FC = () => {
  const { contacts } = useApp();

  const getStatusColor = (status: ProspectingStatus) => {
      switch(status) {
          case 'Ideia captada': return 'bg-green-100 text-green-700';
          case 'Em negociação': return 'bg-blue-100 text-blue-700';
          case 'Não atendeu': return 'bg-red-100 text-red-700';
          case 'Improdutivo': return 'bg-gray-100 text-gray-700';
          case 'Não será feito': return 'bg-gray-200 text-gray-500 line-through';
          default: return 'bg-yellow-100 text-yellow-700';
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Prospecção de Contatos</h2>
        <div className="text-sm text-gray-500">
            Acompanhamento de status de ligações e visitas
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                  <thead>
                      <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
                          <th className="p-4 font-semibold">Contato</th>
                          <th className="p-4 font-semibold">Categoria</th>
                          <th className="p-4 font-semibold">Responsável</th>
                          <th className="p-4 font-semibold">Data Contato</th>
                          <th className="p-4 font-semibold">Status</th>
                          <th className="p-4 font-semibold">Observações</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                      {contacts.map(contact => (
                          <tr key={contact.id} className="hover:bg-gray-50 transition-colors">
                              <td className="p-4 font-medium text-gray-800">
                                  {contact.name}
                                  <div className="text-xs text-gray-500 font-normal">{contact.phone}</div>
                              </td>
                              <td className="p-4 text-gray-600">{contact.category}</td>
                              <td className="p-4 text-gray-600">{contact.responsibleMember || '-'}</td>
                              <td className="p-4 text-gray-600">{contact.lastContactDate || '-'}</td>
                              <td className="p-4">
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(contact.prospectingStatus)}`}>
                                      {contact.prospectingStatus}
                                  </span>
                              </td>
                              <td className="p-4 text-gray-500 italic truncate max-w-xs" title={contact.notes}>
                                  {contact.notes || '-'}
                              </td>
                          </tr>
                      ))}
                      {contacts.length === 0 && (
                          <tr>
                              <td colSpan={6} className="p-8 text-center text-gray-400">Nenhum contato cadastrado.</td>
                          </tr>
                      )}
                  </tbody>
              </table>
          </div>
      </div>
    </div>
  );
};

export default Prospecting;