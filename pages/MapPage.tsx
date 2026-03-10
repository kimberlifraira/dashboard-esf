import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Contact, Project } from '../types';
import { MapPin, Briefcase, Users } from 'lucide-react';

// Fix for default Leaflet icons in React
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Green Icon for Projects
const ProjectIcon = new Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/markers-default/green-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to handle map flying
const MapFlyTo = ({ location }: { location: { lat: number; lng: number } }) => {
    const map = useMap();
    useEffect(() => {
        if (location.lat !== 0 && location.lng !== 0) {
            map.flyTo([location.lat, location.lng], 16, { duration: 1.5 });
        }
    }, [location, map]);
    return null;
};

const MapPage: React.FC = () => {
  const { contacts, projects, settings } = useApp();
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number }>({ lat: 0, lng: 0 });

  // Initial center (HQ)
  const center = [settings.hqLocation.lat, settings.hqLocation.lng];

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] gap-4">
      {/* Sidebar List */}
      <div className="w-full lg:w-80 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
         <div className="p-4 border-b border-gray-100 bg-gray-50">
             <h3 className="font-bold text-gray-800">Itens Mapeados</h3>
             <p className="text-xs text-gray-500">Clique para localizar no mapa</p>
         </div>
         <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
             <div className="px-2 py-1 text-xs font-semibold text-gray-400 uppercase">Sede</div>
             <button 
                onClick={() => setSelectedLocation({ lat: settings.hqLocation.lat, lng: settings.hqLocation.lng })}
                className="w-full text-left p-3 rounded-lg hover:bg-esf-50 border border-transparent hover:border-esf-200 transition-all flex items-center gap-3 group"
             >
                 <div className="bg-gray-800 text-white p-1.5 rounded-md group-hover:bg-esf-600">
                     <MapPin size={16} />
                 </div>
                 <div>
                     <p className="font-medium text-sm text-gray-700">{settings.organizationName}</p>
                     <p className="text-xs text-gray-500">Sede</p>
                 </div>
             </button>

             <div className="px-2 py-1 text-xs font-semibold text-gray-400 uppercase mt-4">Projetos</div>
             {projects.map(p => (
                 <button 
                    key={p.id}
                    onClick={() => setSelectedLocation({ lat: p.location.lat, lng: p.location.lng })}
                    className="w-full text-left p-3 rounded-lg hover:bg-green-50 border border-transparent hover:border-green-200 transition-all flex items-center gap-3 group"
                 >
                     <div className="bg-green-100 text-green-700 p-1.5 rounded-md">
                         <Briefcase size={16} />
                     </div>
                     <div>
                         <p className="font-medium text-sm text-gray-700">{p.name}</p>
                         <p className="text-xs text-gray-500 truncate w-40">{p.location.address}</p>
                     </div>
                 </button>
             ))}

             <div className="px-2 py-1 text-xs font-semibold text-gray-400 uppercase mt-4">Contatos</div>
             {contacts.map(c => (
                 <button 
                    key={c.id}
                    onClick={() => setSelectedLocation({ lat: c.location.lat, lng: c.location.lng })}
                    className="w-full text-left p-3 rounded-lg hover:bg-blue-50 border border-transparent hover:border-blue-200 transition-all flex items-center gap-3 group"
                 >
                     <div className="bg-blue-100 text-blue-700 p-1.5 rounded-md">
                         <Users size={16} />
                     </div>
                     <div>
                         <p className="font-medium text-sm text-gray-700">{c.name}</p>
                         <p className="text-xs text-gray-500 truncate w-40">{c.location.address}</p>
                     </div>
                 </button>
             ))}
         </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative z-0">
          {/* @ts-ignore */}
          <MapContainer center={[center[0], center[1]]} zoom={13} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapFlyTo location={selectedLocation} />
              
              {/* HQ Marker */}
              <Marker position={[settings.hqLocation.lat, settings.hqLocation.lng]} icon={DefaultIcon}>
                  <Popup>
                      <strong>{settings.organizationName}</strong><br/>
                      {settings.hqLocation.address}
                  </Popup>
              </Marker>

              {/* Projects Markers */}
              {projects.map(p => (
                  <Marker key={p.id} position={[p.location.lat, p.location.lng]} icon={ProjectIcon}>
                      <Popup>
                          <strong>Projeto: {p.name}</strong><br/>
                          Status: {p.status}<br/>
                          {p.location.address}
                      </Popup>
                  </Marker>
              ))}

              {/* Contacts Markers */}
              {contacts.map(c => (
                  <Marker key={c.id} position={[c.location.lat, c.location.lng]} icon={DefaultIcon}>
                      <Popup>
                          <strong>{c.name}</strong><br/>
                          {c.role}<br/>
                          {c.location.address}
                      </Popup>
                  </Marker>
              ))}
          </MapContainer>
      </div>
    </div>
  );
};

export default MapPage;