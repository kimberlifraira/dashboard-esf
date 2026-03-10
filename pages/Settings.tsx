import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Save, Upload, MapPin, Lock, User, Camera } from 'lucide-react';

const SettingsPage: React.FC = () => {
  const { user, settings, updateSettings, updateUser } = useApp();
  const logoInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [localUser, setLocalUser] = useState({
      name: user?.name || '',
      email: user?.email || '',
      password: '',
      confirmPassword: ''
  });

  const [localSettings, setLocalSettings] = useState({
      orgName: settings.organizationName,
      hqAddress: settings.hqLocation.address,
      hqLat: settings.hqLocation.lat,
      hqLng: settings.hqLocation.lng
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'avatar') => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              if (type === 'logo') {
                  updateSettings({ logoUrl: reader.result as string });
              } else {
                  updateUser({ avatar: reader.result as string });
              }
          };
          reader.readAsDataURL(file);
      }
  };

  const handleUserSave = (e: React.FormEvent) => {
      e.preventDefault();
      if(localUser.password && localUser.password !== localUser.confirmPassword) {
          alert("As senhas não conferem.");
          return;
      }
      updateUser({ name: localUser.name, email: localUser.email });
      alert("Dados de usuário atualizados!");
  };

  const handleSystemSave = (e: React.FormEvent) => {
      e.preventDefault();
      updateSettings({
          organizationName: localSettings.orgName,
          hqLocation: {
              address: localSettings.hqAddress,
              lat: localSettings.hqLat,
              lng: localSettings.hqLng
          }
      });
      alert("Configurações do sistema atualizadas!");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold text-gray-800">Configurações</h2>

      {/* System Settings */}
      <section className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700 mb-6 pb-2 border-b">Personalização da Organização</h3>
          
          <div className="flex flex-col md:flex-row gap-8">
              <div className="flex flex-col items-center space-y-4">
                  {/* Logo Quadrado / Retangular */}
                  <div className="w-48 h-32 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-gray-50 relative group">
                      {settings.logoUrl ? (
                          <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                      ) : (
                          <div className="flex flex-col items-center text-gray-400">
                              <Upload size={24} />
                              <span className="text-xs mt-1">Logo</span>
                          </div>
                      )}
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                           onClick={() => logoInputRef.current?.click()}>
                           <Camera className="text-white" />
                      </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="text-sm text-esf-600 font-medium hover:underline"
                  >
                      Alterar Logotipo
                  </button>
                  <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'logo')} />
              </div>

              <form onSubmit={handleSystemSave} className="flex-1 space-y-4">
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Organização</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-esf-500"
                        value={localSettings.orgName}
                        onChange={e => setLocalSettings({...localSettings, orgName: e.target.value})}
                      />
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Endereço da Sede (Texto)</label>
                      <div className="flex gap-2">
                         <MapPin className="text-gray-400 mt-2" size={20} />
                         <input 
                            type="text" 
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-esf-500"
                            value={localSettings.hqAddress}
                            onChange={e => setLocalSettings({...localSettings, hqAddress: e.target.value})}
                         />
                      </div>
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Latitude Sede</label>
                             <input type="number" step="any" className="w-full px-4 py-2 border rounded-lg"
                                value={localSettings.hqLat} onChange={e => setLocalSettings({...localSettings, hqLat: parseFloat(e.target.value)})} />
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Longitude Sede</label>
                             <input type="number" step="any" className="w-full px-4 py-2 border rounded-lg"
                                value={localSettings.hqLng} onChange={e => setLocalSettings({...localSettings, hqLng: parseFloat(e.target.value)})} />
                        </div>
                   </div>
                   <div className="pt-2 flex justify-end">
                       <button type="submit" className="bg-esf-600 text-white px-6 py-2 rounded-lg hover:bg-esf-700 flex items-center gap-2">
                           <Save size={18} /> Salvar Configurações
                       </button>
                   </div>
              </form>
          </div>
      </section>

      {/* User Settings */}
      <section className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
           <h3 className="text-lg font-semibold text-gray-700 mb-6 pb-2 border-b">Perfil do Usuário</h3>
           <div className="flex flex-col md:flex-row gap-8">
               {/* User Avatar Circle */}
               <div className="flex flex-col items-center space-y-4">
                    <div className="w-24 h-24 rounded-full border border-gray-200 shadow-sm flex items-center justify-center overflow-hidden bg-gray-100 relative group">
                        {user?.avatar ? (
                            <img src={user.avatar} alt="User" className="w-full h-full object-cover" />
                        ) : (
                            <User size={40} className="text-gray-400" />
                        )}
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            onClick={() => avatarInputRef.current?.click()}>
                            <Camera className="text-white" size={20} />
                        </div>
                    </div>
                    <button 
                        type="button"
                        onClick={() => avatarInputRef.current?.click()}
                        className="text-xs text-gray-500 hover:text-esf-600 font-medium"
                    >
                        Alterar Foto
                    </button>
                    <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'avatar')} />
               </div>

               <form onSubmit={handleUserSave} className="flex-1 space-y-4">
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
                      <div className="relative">
                          <User className="absolute left-3 top-2.5 text-gray-400" size={18} />
                          <input 
                            type="text" 
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-esf-500"
                            value={localUser.name}
                            onChange={e => setLocalUser({...localUser, name: e.target.value})}
                          />
                      </div>
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email de Acesso</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-esf-500"
                        value={localUser.email}
                        onChange={e => setLocalUser({...localUser, email: e.target.value.replace(/\s/g, '')})}
                      />
                   </div>
                   
                   <div className="pt-4 border-t border-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Nova Senha</label>
                          <div className="relative">
                              <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
                              <input 
                                type="password" 
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-esf-500"
                                value={localUser.password}
                                onChange={e => setLocalUser({...localUser, password: e.target.value})}
                              />
                          </div>
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar Senha</label>
                          <input 
                            type="password" 
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-esf-500"
                            value={localUser.confirmPassword}
                            onChange={e => setLocalUser({...localUser, confirmPassword: e.target.value})}
                          />
                       </div>
                   </div>

                   <div className="pt-2 flex justify-end">
                       <button type="submit" className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 flex items-center gap-2">
                           <Save size={18} /> Atualizar Perfil
                       </button>
                   </div>
               </form>
           </div>
      </section>
    </div>
  );
};

export default SettingsPage;