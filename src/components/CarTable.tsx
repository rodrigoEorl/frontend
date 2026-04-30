import React from 'react';
import type { Car } from '../types/car';

interface Props {
  cars: Car[];
  selectedId: number | null;
  onSelect: (car: Car) => void;
  loading: boolean;
}

const COLOR_SWATCHES: Record<string, string> = {
  Blanco: '#f8f9fa', Negro: '#212529', Gris: '#6c757d', Plata: '#adb5bd',
  Azul: '#0d6efd', Rojo: '#dc3545', Verde: '#198754', Amarillo: '#ffc107',
  Naranja: '#fd7e14', Marrón: '#795548', Beige: '#f5f0e8',
};

export const CarTable: React.FC<Props> = ({ cars, selectedId, onSelect, loading }) => {
  if (loading) {
    return (
      <div className="table-loading" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <span>Cargando autos...</span>
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="table-empty" role="status">
        <i className="bi bi-car-front" aria-hidden="true" style={{ fontSize: '2rem' }} />
        <p>No se encontraron autos con los filtros seleccionados.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="cars-table" aria-label="Listado de autos">
        <thead>
          <tr>
            <th scope="col" aria-label="Seleccionar" />
            <th scope="col">Marca / Modelo</th>
            <th scope="col">Año</th>
            <th scope="col">Tipo</th>
            <th scope="col">Color</th>
            <th scope="col">Asientos</th>
            <th scope="col">Combustible</th>
            <th scope="col">Transmisión</th>
            <th scope="col">Precio</th>
            <th scope="col">Placa</th>
          </tr>
        </thead>
        <tbody>
          {cars.map(car => (
            <tr
              key={car.id}
              className={selectedId === car.id ? 'row-selected' : ''}
              onClick={() => onSelect(car)}
              aria-selected={selectedId === car.id}
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onSelect(car)}
            >
              <td>
                <input
                  type="radio"
                  name="car-select"
                  checked={selectedId === car.id}
                  onChange={() => onSelect(car)}
                  aria-label={`Seleccionar ${car.marca} ${car.modelo}`}
                  onClick={e => e.stopPropagation()}
                />
              </td>
              <td>
                <div className="car-name">
                  <span className="car-brand">{car.marca}</span>
                  <span className="car-model">{car.modelo}</span>
                </div>
              </td>
              <td>{car.año}</td>
              <td>
                <span className="badge-tipo">{car.tipoAuto}</span>
              </td>
              <td>
                <span className="color-cell">
                  <span
                    className="color-swatch"
                    style={{
                      background: COLOR_SWATCHES[car.color] ?? '#dee2e6',
                      border: car.color === 'Blanco' ? '1px solid #dee2e6' : undefined,
                    }}
                    aria-hidden="true"
                  />
                  {car.color}
                </span>
              </td>
              <td>{car.cantidadAsientos}</td>
              <td>{car.combustible ?? '—'}</td>
              <td>{car.transmision ?? '—'}</td>
              <td>
                {car.precio != null
                  ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(car.precio)
                  : '—'}
              </td>
              <td>{car.placa ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
