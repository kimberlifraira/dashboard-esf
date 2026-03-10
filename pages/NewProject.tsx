import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Save, Calendar, MapPin, Users, Award, Upload, Image as ImageIcon } from 'lucide-react';
import { Project, ProjectType } from '../types';

const NewProject: React.FC<{ onSave: () => void }> = ({ onSave }) => {
  const { addProject, members } = useApp();
  const logoInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<Partial<Project>>({
    name: '',
    manager: '',
    assessors: [],
    location: { lat: 0, lng: 0, address: '' },
    reason: '',
    description: '',
    startDate: '',
    endDate: '',
    status: 'Ativo',
    type: 'Ação Pontual',
    isAwarded: false,
    team: [],
    logoUrl: undefined
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name) {
      addProject({
        ...formData as Project,
        id: Date.now().toString()
      });
      onSave();
    }
  };

  const toggleAssessor = (memberName: string) => {
    const current = formData.assessors || [];
    if (current.includes(memberName)) {
        setFormData({ ...formData, assessors: current.filter(m => m !== memberName) });
    } else {
        setFormData({ ...formData, assessors: [...current, memberName] });
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData({ ...formData, logoUrl: reader.result as string });
        };
        reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Novo Projeto</h2>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-8">
        
        {/* Header with Logo Upload */}
        <div className="flex items-start gap-6">
             <div 
                className="w-32 h-32 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-esf-500 relative group overflow-hidden"
                onClick={() => logoInputRef.current?.click()}
             >
                 {formData.logoUrl ? (
                     <img src={formData.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                 ) : (
                     <div className="flex flex-col items-center text-gray-400">
                         <Upload size={24} />
                         <span className="text-xs mt-1">Logo Projeto</span>
                     </div>
                 )}
                 <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <ImageIcon className="text-white" />
                 </div>
                 <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
             </div>
             <div className="flex-1 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Projeto</label>
                    <input 
                        required type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                        value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Projeto</label>
                        <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500"
                            value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as ProjectType})}>
                            <option value="Ação Pontual">Ação Pontual</option>
                            <option value="PA">PA (Projeto Anual)</option>
                            <option value="PFA">PFA (Projeto Final de Ano)</option>
                            <option value="Outro">Outro</option>
                        </select>
                     </div>
                     <div className="flex items-center pt-6">
                         <label className="flex items-center space-x-2 cursor-pointer">
                             <input type="checkbox" className="w-5 h-5 text-esf-600 rounded" 
                                checked={formData.isAwarded} onChange={e => setFormData({...formData, isAwarded: e.target.checked})} />
                             <span className="text-gray-700 font-medium flex items-center gap-1"><Award size={16} className="text-amber-500"/> Projeto Premiado?</span>
                         </label>
                     </div>
                 </div>
             </div>
        </div>

        {/* Info */}
        <section className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Detalhes Operacionais</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Responsável Geral</label>
                    <select 
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                        value={formData.manager}
                        onChange={(e) => setFormData({...formData, manager: e.target.value})}
                    >
                        <option value="">Selecione...</option>
                        {members.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                     <select 
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                    >
                        <option value="Ativo">Ativo</option>
                        <option value="Em Andamento">Em Andamento</option>
                        <option value="Pendente">Planejamento</option>
                    </select>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Justificativa</label>
                    <input 
                        type="text" 
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                        value={formData.reason}
                        onChange={(e) => setFormData({...formData, reason: e.target.value})}
                    />
                </div>
                <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Localização</label>
                     <div className="flex gap-2">
                        <input type="text" className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500"
                            placeholder="Endereço"
                            value={formData.location?.address}
                            onChange={(e) => setFormData({...formData, location: { ...formData.location!, address: e.target.value }})}
                        />
                        <button type="button" className="bg-esf-100 text-esf-700 p-2 rounded-lg"><MapPin size={20}/></button>
                     </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Data de Início</label>
                    <input type="date" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500"
                        value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Previsão de Conclusão</label>
                    <input type="date" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500"
                        value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} />
                </div>
            </div>
        </section>

        {/* Team & Docs */}
        <section className="space-y-4">
             <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 flex items-center gap-2">
                <Users size={20} /> Assessores e Documentação
            </h3>
            
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assessores (Membros)</label>
                <div className="flex flex-wrap gap-2 p-3 border border-gray-100 rounded-lg bg-gray-50">
                    {members.map(member => (
                        <button
                            key={member.id}
                            type="button"
                            onClick={() => toggleAssessor(member.name)}
                            className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                                formData.assessors?.includes(member.name)
                                ? 'bg-esf-600 text-white border-esf-600'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-esf-300'
                            }`}
                        >
                            {member.name}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição Completa</label>
                <textarea 
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
            </div>
            
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Documentos Produzidos</label>
                <input type="file" multiple className="block w-full text-sm text-slate-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-esf-50 file:text-esf-700
                    hover:file:bg-esf-100
                "/>
            </div>
        </section>

        <div className="pt-4 flex justify-end">
             <button 
                type="submit" 
                className="bg-esf-600 text-white px-8 py-3 rounded-lg hover:bg-esf-700 shadow-lg shadow-esf-200 flex items-center space-x-2 transition-all transform hover:scale-105"
            >
                <Save size={20} />
                <span>Salvar Projeto</span>
            </button>
        </div>
      </form>
    </div>
  );
};

export default NewProject;