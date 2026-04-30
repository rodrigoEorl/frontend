import React, { useState, useEffect } from 'react';
import type { CarFilter } from '../types/car';
import { COMBUSTIBLES } from '../types/car';
import { carService } from '../services/carService';

interface Props {
  onFilter: (partial: Partial<CarFilter>) => void;
  visible: boolean;
}

export const FilterPanel: React.FC<Props> = ({ onFilter, visible }) => {
  const [marcas, setMarcas] = useState<string[]>([]);
  const [tipos, setTipos] = useState<string[]>([]);
  const [marca, setMarca] = useState('');
  const [tipoAuto, setTipoAuto] = useState('');
  const [combustible, setCombustible] = useState('');

  useEffect(() => {
    carService.getMarcas().then(setMarcas).catch(() => {});
    carService.getTipos().then(setTipos).catch(() => {});
  }, []);

  const handleSearch = () => {
    onFilter({
      marca: marca || undefined,
      tipoAuto: tipoAuto || undefined,
      combustible: combustible || undefined,
    });
  };

  const handleReset = () => {
    setMarca('');
    setTipoAuto('');
    setCombustible('');
    onFilter({ marca: undefined, tipoAuto: undefined, combustible: undefined });
  };

  if (!visible) return null;

  return (
    <div className="filter-panel" aria-label="Panel de filtros">
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="filter-grid">
            <div className="form-group">
              <label htmlFor="f-marca">Marca</label>
              <select id="f-marca" className="form-control" value={marca} onChange={e => setMarca(e.target.value)}>
                <option value="">— Todas —</option>
                {marcas.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="f-tipo">Tipo de auto</label>
              <select id="f-tipo" className="form-control" value={tipoAuto} onChange={e => setTipoAuto(e.target.value)}>
                <option value="">— Todos —</option>
                {tipos.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="f-combustible">Combustible</label>
              <select id="f-combustible" className="form-control" value={combustible} onChange={e => setCombustible(e.target.value)}>
                <option value="">— Todos —</option>
                {COMBUSTIBLES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="filter-actions">
              <button className="btn btn-primary btn-sm" onClick={handleSearch}>
                <i className="bi bi-search me-1" aria-hidden="true" />
                Buscar
              </button>
              <button className="btn btn-outline-secondary btn-sm" onClick={handleReset}>
                Limpiar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
