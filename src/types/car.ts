export interface Car {
  id: number;
  marca: string;
  modelo: string;
  año: number;
  tipoAuto: string;
  cantidadAsientos: number;
  color: string;
  transmision?: string;
  combustible?: string;
  precio?: number;
  placa?: string;
  fechaRegistro: string;
  activo: boolean;
}

export interface CarFormData {
  marca: string;
  modelo: string;
  año: number;
  tipoAuto: string;
  cantidadAsientos: number;
  color: string;
  transmision?: string;
  combustible?: string;
  precio?: number;
  placa?: string;
}

export interface CarFilter {
  marca?: string;
  tipoAuto?: string;
  añoDesde?: number;
  añoHasta?: number;
  combustible?: string;
  page: number;
  pageSize: number;
}

export interface PagedResult<T> {
  data: T[];
  totalRecords: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const TIPOS_AUTO = ['Sedán', 'SUV', 'Hatchback', 'Pickup', 'Coupé', 'Minivan', 'Convertible'] as const;
export const TRANSMISIONES = ['Automático', 'Manual', 'CVT'] as const;
export const COMBUSTIBLES = ['Gasolina', 'Diésel', 'Híbrido', 'Eléctrico'] as const;
export const COLORES = ['Blanco', 'Negro', 'Gris', 'Plata', 'Azul', 'Rojo', 'Verde', 'Amarillo', 'Naranja', 'Marrón', 'Beige', 'Otro'] as const;
