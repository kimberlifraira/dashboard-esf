import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserProfile } from '../types';
import { Shield, User, Plus, Trash2, Edit2, Check, X, Eye, EyeOff, LogIn } from 'lucide-react';

const ProfileManagement: React.FC = () => {
  const { users, currentUser, addUser, updateUser, deleteUser, switchProfile } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form State
  const initialFormState: Partial<UserProfile> = {
    name: '',
    email: '',
    password: '',
    role: 'Padrão',
    avatar: ''
  };
  const [formData, setFormData] = useState<Partial<UserProfile>>(initialFormState);

  // Master Check
  const isMaster = currentUser?.role === 'Master';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.password) {
        if (formData.id) {
            updateUser(formData as UserProfile);
        } else {
            addUser({ 
                ...formData, 
                id: Date.now().toString(),
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || '')}&background=random`
            } as UserProfile);
        }
        resetForm();
    }
  };

  const handleEdit = (user: UserProfile) => {
      // Only Master can edit others. Users can edit themselves (logic simplified here)
      if (isMaster || user.id === currentUser?.id) {
        setFormData(user);
        setIsEditing(true);
      } else {
          alert("Você não tem permissão para editar este perfil.");
      }
  };

  const handleDelete = (id: string) => {
      if (window.confirm('Tem certeza que deseja excluir este perfil?')) {
          deleteUser(id);
      }
  };

  const resetForm = () => {
      setFormData(initialFormState);
      setIsEditing(false);
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Gestão de Acesso</h2>
            <p className="text-gray-500 text-sm">Gerencie os perfis de acesso ao painel</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* List of Profiles */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              {users.map(user => (
                  <div 
                    key={user.id} 
                    className={`bg-white rounded-xl shadow-sm border p-5 transition-all relative group ${
                        currentUser?.id === user.id ? 'border-esf-500 ring-2 ring-esf-100' : 'border-gray-100 hover:shadow-md'
                    }`}
                  >
                      {/* Active Badge */}
                      {currentUser?.id === user.id && (
                          <div className="absolute top-3 right-3 bg-esf-100 text-esf-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-esf-500"></span> ATIVO
                          </div>
                      )}

                      <div className="flex items-start gap-4 mb-4">
                          <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-full bg-gray-100 object-cover border border-gray-200" />
                          <div>
                              <h3 className="font-bold text-gray-800 text-lg leading-tight">{user.name}</h3>
                              <div className="flex items-center gap-2 mt-1">
                                  {user.role === 'Master' ? (
                                      <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded font-bold flex items-center gap-1">
                                          <Shield size={10} /> MESTRE
                                      </span>
                                  ) : (
                                      <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded font-medium">Padrão</span>
                                  )}
                              </div>
                              <p className="text-sm text-gray-500 mt-1">{user.email}</p>
                          </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                           {currentUser?.id !== user.id && (
                               <button 
                                onClick={() => switchProfile(user.id)}
                                className="text-sm font-medium text-esf-600 hover:text-esf-800 flex items-center gap-1"
                               >
                                   <LogIn size={14} /> Trocar para este perfil
                               </button>
                           )}
                           
                           <div className="flex items-center gap-2 ml-auto">
                               {(isMaster || currentUser?.id === user.id) && (
                                   <button onClick={() => handleEdit(user)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Editar">
                                       <Edit2 size={16} />
                                   </button>
                               )}
                               {isMaster && user.role !== 'Master' && (
                                   <button onClick={() => handleDelete(user.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Excluir">
                                       <Trash2 size={16} />
                                   </button>
                               )}
                           </div>
                      </div>
                  </div>
              ))}
          </div>

          {/* Add/Edit Form */}
          <div className="lg:col-span-1">
               <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 sticky top-6">
                   <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">{isEditing ? 'Editar Perfil' : 'Novo Perfil'}</h3>
                        {isEditing && <button onClick={resetForm} className="text-xs text-red-500 hover:underline">Cancelar</button>}
                   </div>

                   <form onSubmit={handleSubmit} className="space-y-4">
                       <div>
                           <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Nome</label>
                           <input 
                            type="text" 
                            required 
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                            value={formData.name}
                            onChange={e => setFormData({...formData, name: e.target.value})}
                           />
                       </div>

                       <div>
                           <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email</label>
                           <input 
                            type="email" 
                            required 
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500 outline-none"
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value.replace(/\s/g, '')})}
                           />
                       </div>

                       {/* Password Field Logic */}
                       {(isMaster || !formData.id || currentUser?.id === formData.id) && (
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Senha</label>
                                <div className="relative">
                                    <input 
                                        type={showPassword ? "text" : "password"} 
                                        required 
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-esf-500 outline-none pr-10"
                                        value={formData.password}
                                        onChange={e => setFormData({...formData, password: e.target.value})}
                                    />
                                    <button 
                                        type="button" 
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                                {!isMaster && <p className="text-xs text-gray-400 mt-1">Somente o perfil Mestre pode ver senhas de outros usuários.</p>}
                            </div>
                       )}

                       {/* Role Selection (Only Master can change roles) */}
                       {isMaster && (
                           <div>
                               <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Nível de Acesso</label>
                               <div className="flex gap-4 mt-2">
                                   <label className="flex items-center gap-2 cursor-pointer">
                                       <input 
                                        type="radio" 
                                        name="role" 
                                        className="text-esf-600 focus:ring-esf-500"
                                        checked={formData.role === 'Padrão'}
                                        onChange={() => setFormData({...formData, role: 'Padrão'})}
                                       />
                                       <span className="text-sm text-gray-700">Padrão</span>
                                   </label>
                                   <label className="flex items-center gap-2 cursor-pointer">
                                       <input 
                                        type="radio" 
                                        name="role" 
                                        className="text-esf-600 focus:ring-esf-500"
                                        checked={formData.role === 'Master'}
                                        onChange={() => setFormData({...formData, role: 'Master'})}
                                        disabled={formData.id === 'master-1'} // Cannot demote the main admin
                                       />
                                       <span className="text-sm text-gray-700">Mestre</span>
                                   </label>
                               </div>
                           </div>
                       )}

                       <button 
                        type="submit" 
                        className="w-full bg-esf-600 text-white py-3 rounded-xl hover:bg-esf-700 font-bold shadow-lg shadow-esf-200 transition-all transform hover:scale-[1.02] flex justify-center items-center gap-2 mt-4"
                       >
                           {isEditing ? <Check size={18} /> : <Plus size={18} />}
                           {isEditing ? 'Salvar Alterações' : 'Criar Perfil'}
                       </button>
                   </form>
               </div>
          </div>
      </div>
    </div>
  );
};

export default ProfileManagement;