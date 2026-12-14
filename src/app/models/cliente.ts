export interface Cliente {
  id: number;
  nombre_completo: string;
  email: string;
  telefono: string | null;
  empresa: string;
}

export type ClienteDatos = Omit<Cliente, 'id'>;