import React, { useState, useEffect } from 'react';
import { Dog, Calendar, Users, LayoutDashboard, Menu, X, Settings, Info, Bone } from 'lucide-react';

// Importamos los componentes (Tendrás que renombrar los archivos después)
import Perros from './components/Perros'; 
import Sesiones from './components/Sesiones';
import Propietarios from './components/Propietarios';

// --- COMPONENTE DASHBOARD ---
// --- COMPONENTE DASHBOARD (Vista Principal) ---
const DashboardView = ({ sesionesHoy, perrosActivos, totalClientes, proximaSesion }) => (
  <>
    <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h2 className="text-3xl font-bold text-gray-800">Centro Canino</h2>
        <p className="text-gray-500 mt-1">Gestión de adiestramiento, guardería y clientes.</p>
      </div>
      <div className="bg-white p-2 rounded-full shadow-sm flex items-center gap-3 px-4">
        <div className="text-right hidden md:block">
          <p className="text-xs font-bold text-gray-700">Admin Demo</p>
          <p className="text-[10px] text-gray-400">Entrenador Principal</p>
        </div>
        <span className="w-10 h-10 rounded-full bg-indigo-900 text-white flex items-center justify-center font-bold">
          K9
        </span>
      </div>
    </header>

    {/* KPIs / Métricas */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500 hover:shadow-md transition">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Sesiones Hoy</p>
            <p className="text-2xl font-bold text-gray-800">{sesionesHoy}</p>
          </div>
          <div className="p-3 bg-orange-50 rounded-lg">
            <Calendar className="text-orange-500" size={24} />
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-indigo-500 hover:shadow-md transition">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Perros en Campus</p>
            <p className="text-2xl font-bold text-gray-800">{perrosActivos}</p>
          </div>
          <div className="p-3 bg-indigo-50 rounded-lg">
            <Dog className="text-indigo-500" size={24} />
          </div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-emerald-500 hover:shadow-md transition">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Clientes Activos</p>
            <p className="text-2xl font-bold text-gray-800">{totalClientes}</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg">
            <Users className="text-emerald-500" size={24} />
          </div>
        </div>
      </div>
    </div>

    {/* ESTE ES EL BLOQUE QUE FALTABA O NO SE USABA: Próxima Sesión */}
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        <CalendarIcon /> Próxima Sesión Agendada
      </h3>
      {proximaSesion ? (
        <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-100">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center text-orange-600 font-bold text-lg border border-gray-100">
              {proximaSesion.hora}
            </div>
            <div>
              <p className="font-bold text-gray-800 text-lg">{proximaSesion.tipo}</p>
              <p className="text-sm text-gray-500">
                <span className="font-medium text-slate-700">{proximaSesion.cliente}</span> con 
                <span className="font-medium text-indigo-600"> {proximaSesion.perro}</span>
              </p>
            </div>
          </div>
          <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-sm ${proximaSesion.estado === 'Completada' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
            {proximaSesion.estado === 'Pendiente' ? '⏳ Pendiente' : '✅ Completada'}
          </span>
        </div>
      ) : (
          <p className="text-gray-500 italic">No hay sesiones pendientes próximas.</p>
      )}
    </div>
  </>
);

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');

  // --- DATOS INICIALES (MOCK DATA CANINA) ---
  const initialPerros = [
    { 
      id: 1, nombre: 'Max', raza: 'Border Collie', nivel: 'Agility Avanzado', estado: 'activo', edad: 3, 
      imagen: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=300&h=200',
      veterinario: [{ id: 101, fecha: '2023-10-01', tipo: 'Vacuna Rabia', notas: 'Todo ok' }],
      conducta: [{ id: 201, fecha: '2023-11-20', tipo: 'Incidente', notas: 'Reactivo con otros machos' }]
    },
    { id: 2, nombre: 'Luna', raza: 'Golden Retriever', nivel: 'Cachorros', estado: 'activo', edad: 0.5, imagen: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&fit=crop&q=80&w=300&h=200', veterinario: [], conducta: [] },
    { id: 3, nombre: 'Rocky', raza: 'Pastor Alemán', nivel: 'Obediencia Básica', estado: 'baja', edad: 5, imagen: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=300&h=200', veterinario: [], conducta: [] },
  ];

  const hoy = new Date().toISOString().split('T')[0];
  const initialSesiones = [
    { id: 1, fecha: hoy, hora: '10:00', cliente: 'Pedro S.', perro: 'Max', tipo: 'Agility', estado: 'Completada' },
    { id: 2, fecha: hoy, hora: '18:00', cliente: 'María L.', perro: 'Luna', tipo: 'Obediencia', estado: 'Pendiente' },
  ];

  const initialClientes = [
    { id: 1, nombre: 'Pedro Sánchez', perro: 'Max', telefono: '600 111 222', email: 'pedro@email.com', saldo: 50, estado: 'Activo' },
    { id: 2, nombre: 'María López', perro: 'Luna', telefono: '600 333 444', email: 'maria@email.com', saldo: -20, estado: 'Activo' },
  ];

  // --- PERSISTENCIA (OJO: CAMBIAMOS LAS CLAVES A 'k9_...') ---
  const loadData = (key, initial) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  };

  const [perros, setPerros] = useState(() => loadData('k9_perros', initialPerros));
  const [sesiones, setSesiones] = useState(() => loadData('k9_sesiones', initialSesiones));
  const [clientes, setClientes] = useState(() => loadData('k9_clientes', initialClientes));

  useEffect(() => { localStorage.setItem('k9_perros', JSON.stringify(perros)); }, [perros]);
  useEffect(() => { localStorage.setItem('k9_sesiones', JSON.stringify(sesiones)); }, [sesiones]);
  useEffect(() => { localStorage.setItem('k9_clientes', JSON.stringify(clientes)); }, [clientes]);

  // --- CÁLCULOS ---
  const sesionesHoy = sesiones.filter(c => c.fecha === hoy).length;
  const perrosActivos = perros.filter(c => c.estado === 'activo').length;
  const totalClientes = clientes.length;
  const proximaSesion = sesiones.filter(c => c.estado === 'Pendiente')[0];

  const menuItems = [
    { id: 'dashboard', name: 'Panel Principal', icon: <LayoutDashboard size={20} /> },
    { id: 'perros', name: 'Nuestros Perros', icon: <Dog size={20} /> },
    { id: 'clientes', name: 'Propietarios', icon: <Users size={20} /> },
    { id: 'agenda', name: 'Agenda Sesiones', icon: <Calendar size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-indigo-900 text-white transition-all duration-300 flex flex-col shadow-xl z-20`}>
        <div className="p-4 flex items-center justify-between h-16 border-b border-indigo-800">
          {isSidebarOpen && <h1 className="text-lg font-bold text-orange-400 tracking-tight">K9 Manager</h1>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-indigo-800 rounded text-indigo-200 hover:text-white transition">
            {isSidebarOpen ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
        <nav className="flex-1 mt-6 px-2 space-y-1">
          {menuItems.map((item) => (
            <div key={item.id} onClick={() => setCurrentView(item.id)} className={`flex items-center px-3 py-3 cursor-pointer rounded-lg transition-all duration-200 group ${currentView === item.id ? 'bg-orange-500 text-white shadow-md' : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'}`}>
              <div className={`${currentView === item.id ? 'text-white' : 'text-indigo-200 group-hover:text-white'}`}>{item.icon}</div>
              {isSidebarOpen && <span className="ml-3 font-medium text-sm">{item.name}</span>}
            </div>
          ))}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <div className="bg-orange-500 text-white text-xs font-bold px-4 py-2 flex items-center justify-center gap-2 shadow-sm z-10">
          <Info size={14} className="text-white" />
          <span>VERSIÓN DEMO CENTROS CANINOS • Datos de ejemplo</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-6xl mx-auto">
            {currentView === 'dashboard' && <DashboardView sesionesHoy={sesionesHoy} perrosActivos={perrosActivos} totalClientes={totalClientes} proximaSesion={proximaSesion} />}
            
            {/* AQUÍ CARGAMOS LOS COMPONENTES RENOMBRADOS */}
            {currentView === 'perros' && <Perros data={perros} setPerros={setPerros} />}
            {currentView === 'clientes' && <Propietarios data={clientes} setClientes={setClientes} />}
            {currentView === 'agenda' && <Sesiones data={sesiones} setSesiones={setSesiones} />}
          </div>
        </div>
      </main>
    </div>
  );
}
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
);

export default App;