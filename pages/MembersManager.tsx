import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, User, Trash2, Edit2, Check, X, FileText, Briefcase, Award } from 'lucide-react';
import { Member, MemberDepartment } from '../types';

const MembersManager: React.FC = () => {
  const { members, addMember, updateMember, deleteMember } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [filterDept, setFilterDept] = useState<string>('Todos');

  const initialFormState: Partial<Member> = {
      name: '',
      currentRole: '',
      previousRole: '',
      department: 'Projetos',
      status: 'Ativo',
      projectsManaged: [],
      pastProjects: [],
      writtenDocuments: [],
      email: '',
      phone: ''
  };

  const [formData, setFormData] = useState<Partial<Member>>(initialFormState);
  const [tempProject, setTempProject] = useState('');
  const [tempManaged, setTempManaged] = useState('');
  const [tempDoc, setTempDoc] = useState('');

  const departments: MemberDepartment[] = ['Presidência', 'Vice-Presidência', 'Projetos', 'Marketing', 'Gestão de Pessoas', 'Financeiro'];

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (formData.name && formData.currentRole) {
          if (formData.id) {
              updateMember(formData as Member);
          } else {
              addMember({ ...formData, id: Date.now().toString() } as Member);
          }
          resetForm();
      }
  };

  const resetForm = () => {
      setFormData(initialFormState);
      setIsEditing(false);
  };

  const handleEdit = (member: Member) => {
      setFormData(member);
      setIsEditing(true);
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    const limited = numbers.slice(0, 13);
    if (limited.length === 0) return '';
    if (limited.length <= 2) return `+${limited}`;
    if (limited.length <= 4) return `+${limited.slice(0, 2)} ${limited.slice(2)}`;
    if (limited.length <= 9) return `+${limited.slice(0, 2)} ${limited.slice(2, 4)} ${limited.slice(4)}`;
    return `+${limited.slice(0, 2)} ${limited.slice(2, 4)} ${limited.slice(4, 9)}-${limited.slice(9)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, phone: formatPhoneNumber(e.target.value) });
  };

  const addItem = (field: 'pastProjects' | 'writtenDocuments' | 'projectsManaged', value: string, setter: (s: string) => void) => {
      if (value.trim()) {
          setFormData({ ...formData, [field]: [...(formData[field] || []), value] });
          setter('');
      }
  };

  const removeItem = (field: 'pastProjects' | 'writtenDocuments' | 'projectsManaged', index: number) => {
      const newArray = [...(formData[field] || [])];
      newArray.splice(index, 1);
      setFormData({ ...formData, [field]: newArray });
  };

  const filteredMembers = filterDept === 'Todos' ? members : members.filter(m => m.department === filterDept);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
       {/* List Side */}
       <div className="flex-1 flex flex-col space-y-4">
           <div className="flex justify-between items-center">
               <h2 className="text-2xl font-bold text-gray-800">Membros da Equipe</h2>
               <select 
                 className="border rounded-lg px-3 py-1 text-sm bg-white"
                 value={filterDept}
                 onChange={e => setFilterDept(e.target.value)}
               >
                   <option value="Todos">Todas Secretarias</option>
                   {departments.map(d => <option key={d} value={d}>{d}</option>)}
               </select>
           </div>
           
           <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
               {filteredMembers.map(member => (
                   <div key={member.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 items-start">
                       <div className="w-12 h-12 rounded-full bg-esf-50 flex items-center justify-center text-esf-700 flex-shrink-0">
                           <User size={20} />
                       </div>
                       <div className="flex-1">
                           <div className="flex justify-between items-start">
                               <div>
                                   <h3 className="font-bold text-gray-800">{member.name}</h3>
                                   <p className="text-sm text-esf-600 font-medium">{member.currentRole} • {member.department}</p>
                                   {member.previousRole && <p className="text-xs text-gray-400">Ex: {member.previousRole}</p>}
                               </div>
                               <div className="flex gap-2">
                                   <button onClick={() => handleEdit(member)} className="text-blue-500 hover:bg-blue-50 p-1 rounded"><Edit2 size={16}/></button>
                                   <button onClick={() => deleteMember(member.id)} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash2 size={16}/></button>
                               </div>
                           </div>
                           
                           {/* Projects & Docs Chips */}
                           <div className="mt-3 space-y-2">
                               {member.projectsManaged.length > 0 && (
                                   <div className="flex flex-wrap gap-1 items-center">
                                       <Award size={12} className="text-amber-500" />
                                       <span className="text-[10px] font-semibold text-gray-500 mr-1">Gerenciou:</span>
                                       {member.projectsManaged.map((p, i) => (
                                           <span key={i} className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded">{p}</span>
                                       ))}
                                   </div>
                               )}
                               {member.pastProjects.length > 0 && (
                                   <div className="flex flex-wrap gap-1 items-center">
                                       <Briefcase size={12} className="text-gray-400" />
                                       <span className="text-[10px] font-semibold text-gray-500 mr-1">Equipe:</span>
                                       {member.pastProjects.map((p, i) => (
                                           <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{p}</span>
                                       ))}
                                   </div>
                               )}
                               {member.writtenDocuments.length > 0 && (
                                   <div className="flex flex-wrap gap-1 items-center">
                                       <FileText size={12} className="text-gray-400" />
                                       {member.writtenDocuments.map((d, i) => (
                                           <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{d}</span>
                                       ))}
                                   </div>
                               )}
                           </div>
                       </div>
                   </div>
               ))}
           </div>
       </div>

       {/* Form Side */}
       <div className="w-full lg:w-96 bg-white rounded-xl shadow-lg border border-gray-100 p-6 overflow-y-auto custom-scrollbar">
           <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-800">{isEditing ? 'Editar Membro' : 'Novo Membro'}</h3>
                {isEditing && <button onClick={resetForm} className="text-xs text-red-500 hover:underline">Cancelar</button>}
           </div>
           
           <form onSubmit={handleSubmit} className="space-y-4">
               <div>
                   <label className="block text-xs font-medium text-gray-700 mb-1">Nome Completo</label>
                   <input required type="text" className="w-full border rounded-lg px-3 py-2 text-sm" 
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
               </div>
               
               <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Secretaria</label>
                    <select className="w-full border rounded-lg px-2 py-2 text-sm"
                    value={formData.department} onChange={e => setFormData({...formData, department: e.target.value as any})}>
                        {departments.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                </div>

               <div className="grid grid-cols-2 gap-3">
                   <div>
                       <label className="block text-xs font-medium text-gray-700 mb-1">Cargo Atual</label>
                       <input required type="text" className="w-full border rounded-lg px-3 py-2 text-sm" 
                        value={formData.currentRole} onChange={e => setFormData({...formData, currentRole: e.target.value})} />
                   </div>
                   <div>
                       <label className="block text-xs font-medium text-gray-700 mb-1">Cargo Anterior</label>
                       <input type="text" className="w-full border rounded-lg px-3 py-2 text-sm" 
                        value={formData.previousRole} onChange={e => setFormData({...formData, previousRole: e.target.value})} />
                   </div>
               </div>

               <div>
                   <label className="block text-xs font-medium text-gray-700 mb-1">Contato (Email / Tel)</label>
                   <input 
                    type="email" 
                    placeholder="Email (sem espaços)" 
                    className="w-full border rounded-lg px-3 py-2 text-sm mb-2" 
                    value={formData.email} 
                    onChange={e => setFormData({...formData, email: e.target.value.replace(/\s/g, '')})} 
                   />
                    <input 
                        type="text" 
                        placeholder="Telefone (+XX XX 9XXXX-XXXX)" 
                        className="w-full border rounded-lg px-3 py-2 text-sm" 
                        value={formData.phone} 
                        onChange={handlePhoneChange} 
                    />
               </div>

               {/* Projects Managed */}
               <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                   <label className="block text-xs font-medium text-amber-800 mb-1">Projetos Gerenciados</label>
                   <div className="flex gap-2 mb-2">
                       <input type="text" className="flex-1 border border-amber-200 rounded px-2 py-1 text-xs" placeholder="Nome do projeto"
                        value={tempManaged} onChange={e => setTempManaged(e.target.value)} />
                       <button type="button" onClick={() => addItem('projectsManaged', tempManaged, setTempManaged)} className="bg-amber-500 text-white rounded p-1"><Plus size={14}/></button>
                   </div>
                   <div className="flex flex-wrap gap-1">
                       {formData.projectsManaged?.map((p, i) => (
                           <span key={i} className="text-[10px] bg-white border px-2 py-1 rounded flex items-center gap-1">
                               {p} <button type="button" onClick={() => removeItem('projectsManaged', i)}><X size={10} /></button>
                           </span>
                       ))}
                   </div>
               </div>

               {/* Array Lists Management */}
               <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                   <label className="block text-xs font-medium text-gray-700 mb-1">Participou como Equipe</label>
                   <div className="flex gap-2 mb-2">
                       <input type="text" className="flex-1 border rounded px-2 py-1 text-xs" placeholder="Nome do projeto"
                        value={tempProject} onChange={e => setTempProject(e.target.value)} />
                       <button type="button" onClick={() => addItem('pastProjects', tempProject, setTempProject)} className="bg-esf-600 text-white rounded p-1"><Plus size={14}/></button>
                   </div>
                   <div className="flex flex-wrap gap-1">
                       {formData.pastProjects?.map((p, i) => (
                           <span key={i} className="text-[10px] bg-white border px-2 py-1 rounded flex items-center gap-1">
                               {p} <button type="button" onClick={() => removeItem('pastProjects', i)}><X size={10} /></button>
                           </span>
                       ))}
                   </div>
               </div>

               <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                   <label className="block text-xs font-medium text-gray-700 mb-1">Documentos Escritos</label>
                   <div className="flex gap-2 mb-2">
                       <input type="text" className="flex-1 border rounded px-2 py-1 text-xs" placeholder="Nome do documento"
                        value={tempDoc} onChange={e => setTempDoc(e.target.value)} />
                       <button type="button" onClick={() => addItem('writtenDocuments', tempDoc, setTempDoc)} className="bg-esf-600 text-white rounded p-1"><Plus size={14}/></button>
                   </div>
                   <div className="flex flex-wrap gap-1">
                       {formData.writtenDocuments?.map((d, i) => (
                           <span key={i} className="text-[10px] bg-white border px-2 py-1 rounded flex items-center gap-1">
                               {d} <button type="button" onClick={() => removeItem('writtenDocuments', i)}><X size={10} /></button>
                           </span>
                       ))}
                   </div>
               </div>

               <button type="submit" className="w-full bg-esf-600 text-white py-2 rounded-lg hover:bg-esf-700 font-medium text-sm flex justify-center items-center gap-2">
                   {isEditing ? <Check size={16} /> : <Plus size={16} />}
                   {isEditing ? 'Atualizar Membro' : 'Adicionar Membro'}
               </button>
           </form>
       </div>
    </div>
  );
};

export default MembersManager;