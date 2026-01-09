import React, { useState } from 'react';
import { Calendar, Clock, Save, X, CheckCircle, Pencil, Trash2, Plus } from 'lucide-react';

// IMPORTANTE: Recibimos 'data' (el array de sesiones) y 'setSesiones'
const Sesiones = ({ data, setSesiones }) => {
  const [showForm, setShowForm] = useState(false);

  // Adaptado a campos caninos
  const initialFormState = { 
    id: null, 
    cliente: '', 
    perro: '', 
    tipo: 'Obediencia', // Antes disciplina
    fecha: '', 
    hora: '', 
    estado: 'Pendiente' 
  };
  
  const [nuevaSesion, setNuevaSesion] = useState(initialFormState);

  const handleGuardar = (e) => {
    e.preventDefault();
    if(!nuevaSesion.cliente || !nuevaSesion.perro) return;

    if (nuevaSesion.id) {
      // EDITAR
      const actualizadas = data.map(s => s.id === nuevaSesion.id ? nuevaSesion : s);
      setSesiones(actualizadas); 
    } else {
      // CREAR
      // eslint-disable-next-line react-hooks/purity
      const registrada = { ...nuevaSesion, id: Date.now(), estado: 'Pendiente' };
      setSesiones([registrada, ...data]);
    }
    handleCancelar();
  };

  const handleBorrar = (id) => {
    if (window.confirm('¿Seguro que quieres eliminar esta sesión de la agenda?')) {
      const listaFiltrada = data.filter(s => s.id !== id);
      setSesiones(listaFiltrada); 
    }
  };

  const handleEditar = (sesion) => {
    setNuevaSesion(sesion);
    setShowForm(true);
  };

  const handleCancelar = () => {
    setShowForm(false);
    setNuevaSesion(initialFormState);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Agenda de Sesiones</h2>
          <p className="text-gray-500">Planificación de adiestramientos</p>
        </div>
        <button 
          onClick={() => { setShowForm(!showForm); setNuevaSesion(initialFormState); }} 
          className={`${showForm ? 'bg-gray-500 hover:bg-gray-600' : 'bg-orange-500 hover:bg-orange-600'} text-white px-4 py-2 rounded-lg flex items-center gap-2 transition shadow-lg`}
        >
          {showForm ? <><X size={18}/> Cerrar</> : <><Plus size={18}/> Nueva Sesión</>}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500 mb-8 animate-fade-in-down">
          <h3 className="font-bold text-lg mb-4 text-gray-700">{nuevaSesion.id ? 'Editar Sesión' : 'Agendar Nueva Sesión'}</h3>
          <form onSubmit={handleGuardar} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-500 mb-1">Propietario</label>
              <input 
                type="text" 
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-200 outline-none" 
                value={nuevaSesion.cliente} 
                onChange={(e) => setNuevaSesion({...nuevaSesion, cliente: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">Perro</label>
              <input 
                type="text" // Cambiado a input texto para que sea libre (o podrías hacer un select si pasaras los perros)
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-200 outline-none" 
                value={nuevaSesion.perro} 
                onChange={(e) => setNuevaSesion({...nuevaSesion, perro: e.target.value})}
                placeholder="Nombre del perro..."
              />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">Tipo de Actividad</label>
              <select 
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-200 outline-none" 
                value={nuevaSesion.tipo} 
                onChange={(e) => setNuevaSesion({...nuevaSesion, tipo: e.target.value})}
              >
                <option value="Obediencia">Obediencia Básica</option>
                <option value="Agility">Agility / Deporte</option>
                <option value="Modificación Conducta">Modif. Conducta</option>
                <option value="Cachorros">Clase de Cachorros</option>
                <option value="Guardería">Día de Guardería</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm text-gray-500 mb-1">Fecha</label>
                <input 
                  type="date" 
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-200 outline-none" 
                  value={nuevaSesion.fecha} 
                  onChange={(e) => setNuevaSesion({...nuevaSesion, fecha: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Hora</label>
                <input 
                  type="time" 
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-200 outline-none" 
                  value={nuevaSesion.hora} 
                  onChange={(e) => setNuevaSesion({...nuevaSesion, hora: e.target.value})} 
                />
              </div>
            </div>
            <div className="md:col-span-2 mt-4 flex justify-end gap-2">
              <button type="button" onClick={handleCancelar} className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-lg transition">Cancelar</button>
              <button type="submit" className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 flex items-center gap-2 font-medium">
                <Save size={18} /> {nuevaSesion.id ? 'Actualizar' : 'Guardar en Agenda'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
            <tr>
              <th className="p-4 font-medium">Fecha / Hora</th>
              <th className="p-4 font-medium">Cliente</th>
              <th className="p-4 font-medium">Actividad</th>
              <th className="p-4 font-medium">Perro</th>
              <th className="p-4 font-medium">Estado</th>
              <th className="p-4 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((sesion) => (
              <tr key={sesion.id} className="hover:bg-gray-50 transition group">
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-700 flex items-center gap-2"><Calendar size={14}/> {sesion.fecha}</span>
                    <span className="text-sm text-gray-400 flex items-center gap-2"><Clock size={14}/> {sesion.hora}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-900 font-bold text-xs">
                      {sesion.cliente.charAt(0)}
                    </div>
                    <span className="font-medium text-gray-700">{sesion.cliente}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">{sesion.tipo}</span>
                </td>
                <td className="p-4 text-orange-600 font-medium">{sesion.perro}</td>
                <td className="p-4">
                  {sesion.estado === 'Completada' ? (
                    <span className="text-green-600 flex items-center gap-1 text-sm"><CheckCircle size={14}/> Completada</span>
                  ) : (
                    <span className="text-orange-500 flex items-center gap-1 text-sm">● Pendiente</span>
                  )}
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEditar(sesion)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Editar"><Pencil size={18} /></button>
                    <button onClick={() => handleBorrar(sesion.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition" title="Borrar"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {data.length === 0 && (<div className="p-8 text-center text-gray-500">No hay sesiones agendadas.</div>)}
      </div>
    </div>
  );
};

export default Sesiones;