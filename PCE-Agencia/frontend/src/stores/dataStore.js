import { create } from 'zustand'

export const useClientesStore = create((set) => ({
  clientes: [],
  loading: false,
  error: null,

  setClientes: (clientes) => set({ clientes }),
  addCliente: (cliente) => set((state) => ({ clientes: [...state.clientes, cliente] })),
  updateCliente: (id, cliente) => set((state) => ({
    clientes: state.clientes.map(c => c.id === id ? { ...c, ...cliente } : c)
  })),
  deleteCliente: (id) => set((state) => ({
    clientes: state.clientes.filter(c => c.id !== id)
  })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error })
}))

export const useReservasStore = create((set) => ({
  reservas: [],
  loading: false,
  error: null,

  setReservas: (reservas) => set({ reservas }),
  addReserva: (reserva) => set((state) => ({ reservas: [...state.reservas, reserva] })),
  updateReserva: (id, reserva) => set((state) => ({
    reservas: state.reservas.map(r => r.id === id ? { ...r, ...reserva } : r)
  })),
  cancelarReserva: (id) => set((state) => ({
    reservas: state.reservas.map(r => r.id === id ? { ...r, estado: 'cancelada' } : r)
  })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error })
}))

export const useProveedoresStore = create((set) => ({
  proveedores: [],
  loading: false,
  error: null,

  setProveedores: (proveedores) => set({ proveedores }),
  addProveedor: (proveedor) => set((state) => ({ proveedores: [...state.proveedores, proveedor] })),
  updateProveedor: (id, proveedor) => set((state) => ({
    proveedores: state.proveedores.map(p => p.id === id ? { ...p, ...proveedor } : p)
  })),
  deleteProveedor: (id) => set((state) => ({
    proveedores: state.proveedores.filter(p => p.id !== id)
  })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error })
}))

export const useTransaccionesStore = create((set) => ({
  transacciones: [],
  loading: false,
  error: null,

  setTransacciones: (transacciones) => set({ transacciones }),
  addTransaccion: (transaccion) => set((state) => ({ transacciones: [...state.transacciones, transaccion] })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error })
}))
