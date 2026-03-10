import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Filter, Phone, Mail, MapPin, User, Edit2, Trash2 } from 'lucide-react';
import { Contact } from '../types';

interface ContactsListProps {
  onEdit: (contact: Contact) => void;
}

const ContactsList: React.FC<ContactsListProps> = ({ onEdit }) => {
  const { contacts, deleteContact } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('Todos');

  const filteredContacts = contacts.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'Todos' || c.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este contato?')) {
      deleteContact(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Lista de Contatos</h2>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar contato..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-esf-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
             <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
             <select 
                className="pl-10 pr-8 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-esf-500 appearance-none bg-white"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
             >
                <option value="Todos">Todos</option>
                <option value="Parceiro">Parceiros</option>
                <option value="Voluntário">Voluntários</option>
                <option value="Stakeholder">Stakeholders</option>
             </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContacts.length > 0 ? filteredContacts.map(contact => (
          <div key={contact.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative">
            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => onEdit(contact)}
                  className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Editar">
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(contact.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Excluir">
                  <Trash2 size={16} />
                </button>
            </div>

            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200">
                     {contact.avatar ? (
                         <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                     ) : (
                         <User className="text-gray-400" size={24} />
                     )}
                 </div>
                 <div>
                    <h3 className="font-bold text-gray-800 text-lg leading-tight">{contact.name}</h3>
                    <p className="text-sm text-esf-600 font-medium">{contact.role}</p>
                 </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-3">
               <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full border ${
                  contact.type === 'Parceiro' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                  contact.type === 'Voluntário' ? 'bg-green-50 text-green-700 border-green-200' :
                  'bg-amber-50 text-amber-700 border-amber-200'
                }`}>
                  {contact.type}
                </span>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-gray-400" />
                <span>{contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-gray-400" />
                <span className="truncate">{contact.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gray-400" />
                <span className="truncate">{contact.location.address || 'Sem endereço'}</span>
              </div>
            </div>

            {contact.notes && (
                <div className="mt-4 pt-4 border-t border-gray-50">
                    <p className="text-xs text-gray-500 italic">"{contact.notes}"</p>
                </div>
            )}
          </div>
        )) : (
            <div className="col-span-full py-12 text-center text-gray-400">
                Nenhum contato encontrado.
            </div>
        )}
      </div>
    </div>
  );
};

export default ContactsList;