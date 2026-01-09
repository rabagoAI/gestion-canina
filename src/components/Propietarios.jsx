import React, { useState } from 'react';
import { User, Phone, Dog, Search, Mail, AlertCircle, Plus, X, Pencil, Trash2, Save } from 'lucide-react';

// IMPORTANTE: Recibimos 'data' (que son los clientes) y 'setClientes' desde App.jsx
const Propietarios = ({ data, setClientes }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Estado inicial adaptado a Centro Canino
  const initialFormState = {
    id: null,
    nombre: '',
    perro: '', // Antes era Nivel, ahora es Nombre del Perro
    telefono: '',
    email: '',
    saldo: 0,
    estado: 'Activo'
  };

  const [nuevoCliente, setNuevoCliente] = useState(initialFormState);
  const [busqueda, setBusqueda] = useState('');

  // --- LÓGICA CRUD ---

  const handleGuardar = (e) => {
    e.preventDefault();
    if (!nuevoCliente.nombre) return;

    if (nuevoCliente.id) {
      // EDITAR
      const actualizados = data.map(c => 
        c.id === nuevoCliente.id ? nuevoCliente : c
      );
      setClientes(actualizados);
    } else {
      // CREAR
      // eslint-disable-next-line react-hooks/purity
      const nuevo = { ...nuevoCliente, id: Date.now() };
      setClientes([nuevo, ...data]);
    }
    cerrarModal();
  };

  const handleBorrar = (id) => {
    if (window.confirm('¿Seguro que quieres dar de baja a este cliente?')) {
      setClientes(data.filter(c => c.id !== id));
    }
  };

  const abrirModalEditar = (cliente) => {
    setNuevoCliente(cliente);
    setIsModalOpen(true);
  };

  const abrirModalCrear = () => {
    setNuevoCliente(initialFormState);
    setIsModalOpen(true);
  };

  const cerrarModal = () => {
    setIsModalOpen(false);
    setNuevoCliente(initialFormState);
  };

  // Filtrado para el buscador (Usamos 'data' que viene de las props)
  const clientesFiltrados = data.filter(cliente => 
    cliente.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    cliente.perro.toLowerCase().includes(busqueda.toLowerCase()) ||
    cliente.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="p-6 relative">
      {/* Cabecera y Buscador */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Propietarios</h2>
          <p className="text-gray-500">Gestión de clientes y pagos</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar cliente o perro..." 
              className="w-full pl-10 pr-4 py-2 border rounded-full bg-white focus:ring-2 focus:ring-orange-200 outline-none"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <button 
            onClick={abrirModalCrear}
            className="bg-indigo-900 text-white px-4 py-2 rounded-full hover:bg-indigo-800 flex items-center gap-2 transition shadow-lg whitespace-nowrap"
          >
            <Plus size={20} /> <span className="hidden md:inline">Nuevo Cliente</span>
          </button>
        </div>
      </div>

      {/* Grid de Tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clientesFiltrados.map((cliente) => (
          <div key={cliente.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition relative overflow-hidden group">
            
            {/* Barra de estado visual */}
            <div className={`absolute top-0 left-0 w-full h-1 ${cliente.estado === 'Activo' ? 'bg-emerald-500' : 'bg-gray-300'}`}></div>

            {/* Botones de Acción */}
            <div className="absolute top-3 right-3 flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1 rounded-lg shadow-sm">
              <button onClick={() => abrirModalEditar(cliente)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                <Pencil size={16} />
              </button>
              <button onClick={() => handleBorrar(cliente.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded">
                <Trash2 size={16} />
              </button>
            </div>

            <div className="flex justify-between items-start mb-4 mt-2">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white ${cliente.estado === 'Activo' ? 'bg-indigo-900' : 'bg-gray-400'}`}>
                  {cliente.nombre.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{cliente.nombre}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${cliente.estado === 'Activo' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                    {cliente.estado}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Dog size={16} className="mr-2 text-orange-500" />
                <span className="font-medium">Perro: {cliente.perro}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Phone size={16} className="mr-2 text-gray-400" />
                {cliente.telefono || 'Sin teléfono'}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Mail size={16} className="mr-2 text-gray-400" />
                {cliente.email || 'Sin email'}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
               <div className={`${cliente.saldo < 0 ? 'text-red-500 font-bold' : 'text-emerald-600 font-medium'}`}>
                  Saldo: {cliente.saldo} €
               </div>
               {cliente.saldo < 0 && (
                 <span className="flex items-center text-xs text-red-500 bg-red-50 px-2 py-1 rounded">
                   <AlertCircle size={12} className="mr-1"/> Reclamar
                 </span>
               )}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
            <div className="bg-indigo-900 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold text-lg">{nuevoCliente.id ? 'Editar Cliente' : 'Nuevo Cliente'}</h3>
              <button onClick={cerrarModal} className="hover:bg-indigo-700 p-1 rounded transition"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleGuardar} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Propietario</label>
                <input 
                  required
                  type="text" 
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={nuevoCliente.nombre}
                  onChange={(e) => setNuevoCliente({...nuevoCliente, nombre: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Perro</label>
                  <input 
                    type="text"
                    required
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={nuevoCliente.perro}
                    onChange={(e) => setNuevoCliente({...nuevoCliente, perro: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                  <select 
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={nuevoCliente.estado}
                    onChange={(e) => setNuevoCliente({...nuevoCliente, estado: e.target.value})}
                  >
                    <option value="Activo">Activo</option>
                    <option value="Baja Temporal">Baja Temporal</option>
                    <option value="Baja Definitiva">Baja Definitiva</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  <input 
                    type="tel" 
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={nuevoCliente.telefono}
                    onChange={(e) => setNuevoCliente({...nuevoCliente, telefono: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Saldo (€)</label>
                  <input 
                    type="number" 
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={nuevoCliente.saldo}
                    onChange={(e) => setNuevoCliente({...nuevoCliente, saldo: Number(e.target.value)})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={nuevoCliente.email}
                  onChange={(e) => setNuevoCliente({...nuevoCliente, email: e.target.value})}
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={cerrarModal}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="bg-indigo-900 text-white px-6 py-2 rounded-lg hover:bg-indigo-800 shadow-md font-medium flex items-center gap-2"
                >
                  <Save size={18} /> {nuevoCliente.id ? 'Guardar Cambios' : 'Crear Cliente'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Propietarios;