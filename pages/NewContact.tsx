import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Save, MapPin, Search, Loader2, Camera, User, Plus, X } from 'lucide-react';
import { Contact, ContactCategory, ProspectingStatus } from '../types';

interface NewContactProps {
  onSave: () => void;
  contactToEdit?: Contact | null;
}

const NewContact: React.FC<NewContactProps> = ({ onSave, contactToEdit }) => {
  const { addContact, updateContact, members, projects } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [isCepLoading, setIsCepLoading] = useState(false);
  const [formErrors, setFormErrors] = useState<{ email?: string; phone?: string; address?: string }>({});
  
  // Temp fields for lists
  const [tempProject, setTempProject] = useState('');

  const [formData, setFormData] = useState<Partial<Contact>>({
    name: '',
    role: '',
    phone: '',
    email: '',
    whatsapp: '',
    location: { lat: 0, lng: 0, address: '', cep: '' },
    notes: '',
    type: 'Parceiro',
    category: 'Outro',
    prospectingStatus: 'Pendente',
    responsibleMember: '',
    lastContactDate: '',
    projectsInvolved: [],
    avatar: undefined
  });

  useEffect(() => {
    if (contactToEdit) {
      setFormData(contactToEdit);
    }
  }, [contactToEdit]);

  const categories: ContactCategory[] = ['Interna', 'Professores', 'Escolas', 'Creches', 'ORGs', 'Empreendimentos', 'UBS', 'Outro'];
  const prospectingStatuses: ProspectingStatus[] = ['Não atendeu', 'Improdutivo', 'Não será feito', 'Ideia captada', 'Pendente', 'Em negociação'];

  // Função para aplicar máscara de telefone Internacional +XX XX 9XXXX-XXXX
  const formatPhoneNumber = (value: string) => {
    // Remove tudo que não é dígito
    const numbers = value.replace(/\D/g, '');
    
    // Limita a 13 dígitos (2 País + 2 DDD + 9 Número)
    const limited = numbers.slice(0, 13);

    if (limited.length === 0) return '';
    
    // +55
    if (limited.length <= 2) return `+${limited}`;
    // +55 19
    if (limited.length <= 4) return `+${limited.slice(0, 2)} ${limited.slice(2)}`;
    // +55 19 91234
    if (limited.length <= 9) return `+${limited.slice(0, 2)} ${limited.slice(2, 4)} ${limited.slice(4)}`;
    // +55 19 91234-5678
    return `+${limited.slice(0, 2)} ${limited.slice(2, 4)} ${limited.slice(4, 9)}-${limited.slice(9)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'phone' | 'whatsapp') => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData({ ...formData, [field]: formatted });
    if (formErrors.phone) setFormErrors({ ...formErrors, phone: undefined });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData({ ...formData, avatar: reader.result as string });
        };
        reader.readAsDataURL(file);
    }
  };

  // CEP Search Logic
  const handleCepBlur = async () => {
      const cep = formData.location?.cep?.replace(/\D/g, '');
      if (cep && cep.length === 8) {
          setIsCepLoading(true);
          try {
              const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
              const data = await response.json();
              if (!data.erro) {
                  const fullAddress = `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`;
                  setFormData(prev => ({
                      ...prev,
                      location: { ...prev.location!, address: fullAddress, cep: data.cep }
                  }));
                  // Auto trigger coordinate search
                  handleAddressSearch(fullAddress);
              } else {
                  setFormErrors({...formErrors, address: 'CEP não encontrado.'});
              }
          } catch (error) {
              setFormErrors({...formErrors, address: 'Erro ao buscar CEP.'});
          } finally {
              setIsCepLoading(false);
          }
      }
  };

  // Coordinate Search (Nominatim)
  const handleAddressSearch = async (addressOverride?: string) => {
    const address = addressOverride || formData.location?.address;
    if (!address || address.length < 5) {
      setFormErrors({ ...formErrors, address: 'Digite um endereço válido para buscar.' });
      return;
    }

    setIsGeocoding(true);
    setFormErrors({ ...formErrors, address: undefined });

    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`);
      const data = await response.json();

      if (data && data.length > 0) {
        const firstResult = data[0];
        setFormData(prev => ({
          ...prev,
          location: {
            ...prev.location!,
            lat: parseFloat(firstResult.lat),
            lng: parseFloat(firstResult.lon)
          }
        }));
      } else {
        setFormErrors({ ...formErrors, address: 'Coordenadas não encontradas para este endereço.' });
      }
    } catch (error) {
      console.error("Erro ao buscar endereço:", error);
    } finally {
      setIsGeocoding(false);
    }
  };

  const addProjectInvolved = () => {
      if(tempProject && !formData.projectsInvolved?.includes(tempProject)) {
          setFormData({...formData, projectsInvolved: [...(formData.projectsInvolved || []), tempProject]});
          setTempProject('');
      }
  };

  const removeProjectInvolved = (p: string) => {
      setFormData({...formData, projectsInvolved: formData.projectsInvolved?.filter(item => item !== p)});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name) {
      if (contactToEdit) {
        updateContact(formData as Contact);
      } else {
        addContact({
          ...formData as Contact,
          id: Date.now().toString()
        });
      }
      onSave();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {contactToEdit ? 'Editar Contato' : 'Novo Contato'}
      </h2>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-6">
        
        {/* Photo Upload */}
        <div className="flex justify-center mb-6">
             <div className="relative group">
                 <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                     {formData.avatar ? (
                         <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                     ) : (
                         <User className="text-gray-400" size={40} />
                     )}
                 </div>
                 <div 
                    className="absolute inset-0 bg-black bg-opacity-40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    onClick={() => fileInputRef.current?.click()}
                 >
                     <Camera className="text-white" size={24} />
                 </div>
                 <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarUpload} />
             </div>
        </div>

        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo *</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cargo / Função</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
            />
          </div>
        </div>

        {/* Classification */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Classificação</label>
                <select
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as Contact['type']})}
                >
                    <option value="Parceiro">Parceiro</option>
                    <option value="Voluntário">Voluntário</option>
                    <option value="Stakeholder">Stakeholder</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoria (Origem)</label>
                <select
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value as ContactCategory})}
                >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telefone Celular</label>
            <input 
              type="text" 
              placeholder="+55 19 9XXXX-XXXX"
              maxLength={17}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500 outline-none`}
              value={formData.phone}
              onChange={(e) => handlePhoneChange(e, 'phone')}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
            <input 
              type="text"
              placeholder="+55 19 9XXXX-XXXX"
              maxLength={17} 
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
              value={formData.whatsapp}
              onChange={(e) => handlePhoneChange(e, 'whatsapp')}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500 outline-none`}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value.replace(/\s/g, '')})}
            />
          </div>
        </div>

        {/* Address with CEP */}
        <div className="space-y-2 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2"><MapPin size={18}/> Endereço</h3>
            <div className="flex gap-4">
                 <div className="w-1/3">
                    <label className="block text-xs font-medium text-gray-600 mb-1">CEP (Busca Auto)</label>
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="00000-000"
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500"
                            value={formData.location?.cep}
                            onChange={(e) => setFormData({...formData, location: { ...formData.location!, cep: e.target.value }})}
                            onBlur={handleCepBlur}
                        />
                        {isCepLoading && <Loader2 className="absolute right-2 top-2.5 animate-spin text-gray-400" size={16} />}
                    </div>
                 </div>
                 <div className="flex-1">
                    <label className="block text-xs font-medium text-gray-600 mb-1">Endereço Completo</label>
                    <div className="flex gap-2">
                        <input 
                            type="text" 
                            className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500"
                            value={formData.location?.address}
                            onChange={(e) => setFormData({...formData, location: { ...formData.location!, address: e.target.value }})}
                        />
                        <button 
                            type="button" 
                            onClick={() => handleAddressSearch()}
                            disabled={isGeocoding}
                            className="bg-white border border-gray-300 px-3 py-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                            title="Atualizar Pino no Mapa"
                        >
                            {isGeocoding ? <Loader2 className="animate-spin" size={18}/> : <MapPin size={18}/>}
                        </button>
                    </div>
                 </div>
            </div>
             {formData.location?.lat !== 0 && (
                 <p className="text-xs text-green-600 mt-1">
                     Coordenadas definidas: {formData.location?.lat.toFixed(5)}, {formData.location?.lng.toFixed(5)}
                 </p>
             )}
             {formErrors.address && <p className="text-xs text-red-500">{formErrors.address}</p>}
        </div>

        {/* Prospecting Info */}
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 space-y-4">
             <h3 className="font-semibold text-blue-800 mb-2">Dados de Prospecção</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div>
                     <label className="block text-xs font-medium text-blue-700 mb-1">Responsável</label>
                     <select 
                        className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm"
                        value={formData.responsibleMember}
                        onChange={e => setFormData({...formData, responsibleMember: e.target.value})}
                     >
                         <option value="">Selecione...</option>
                         {members.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                     </select>
                 </div>
                 <div>
                     <label className="block text-xs font-medium text-blue-700 mb-1">Data Contato</label>
                     <input 
                        type="date"
                        className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm"
                        value={formData.lastContactDate}
                        onChange={e => setFormData({...formData, lastContactDate: e.target.value})}
                     />
                 </div>
                 <div>
                     <label className="block text-xs font-medium text-blue-700 mb-1">Status</label>
                     <select 
                        className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm"
                        value={formData.prospectingStatus}
                        onChange={e => setFormData({...formData, prospectingStatus: e.target.value as ProspectingStatus})}
                     >
                         {prospectingStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                     </select>
                 </div>
             </div>
        </div>

        {/* Projects Involved (Stakeholder) */}
        {formData.type === 'Stakeholder' && (
             <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <label className="block text-sm font-medium text-gray-700 mb-2">Projetos Envolvidos</label>
                <div className="flex gap-2 mb-2">
                    <select 
                        className="flex-1 border rounded px-3 py-2 text-sm"
                        value={tempProject}
                        onChange={e => setTempProject(e.target.value)}
                    >
                        <option value="">Selecione um projeto...</option>
                        {projects.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                    </select>
                    <button type="button" onClick={addProjectInvolved} className="bg-esf-600 text-white rounded px-3"><Plus size={18}/></button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {formData.projectsInvolved?.map((p, i) => (
                        <span key={i} className="bg-white border border-gray-200 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                            {p} <button type="button" onClick={() => removeProjectInvolved(p)}><X size={14} className="text-gray-400 hover:text-red-500"/></button>
                        </span>
                    ))}
                </div>
             </div>
        )}

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
            <textarea 
              rows={3}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none resize-none"
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
            ></textarea>
        </div>

        <div className="pt-4 flex justify-end gap-3">
             <button
                type="button"
                onClick={onSave}
                className="px-6 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
             >
                Cancelar
             </button>
            <button 
                type="submit" 
                className="bg-esf-600 text-white px-6 py-3 rounded-lg hover:bg-esf-700 shadow-lg shadow-esf-200 flex items-center space-x-2 transition-all transform hover:scale-105"
            >
                <Save size={20} />
                <span>{contactToEdit ? 'Atualizar' : 'Salvar'} Contato</span>
            </button>
        </div>
      </form>
    </div>
  );
};

export default NewContact;