import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { FilterPanel } from './components/FilterPanel';
import { CarTable } from './components/CarTable';
import { CarFormModal } from './components/CarFormModal';
import { DeleteModal } from './components/DeleteModal';
import { Pagination } from './components/Pagination';
import { useCars } from './hooks/useCars';
import type { Car } from './types/car';
import './App.css';

type ModalState =
  | { type: 'none' }
  | { type: 'create' }
  | { type: 'edit'; car: Car }
  | { type: 'delete'; car: Car };

export default function App() {
  const { result, filter, loading, error, applyFilter, goToPage, refresh } = useCars();
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [filtersVisible, setFiltersVisible] = useState(false);

  const handleSelect = (car: Car) => {
    setSelectedCar(prev => (prev?.id === car.id ? null : car));
  };

  const handleEditClick = () => {
    if (!selectedCar) return;
    setModal({ type: 'edit', car: selectedCar });
  };

  const handleDeleteClick = () => {
    if (!selectedCar) return;
    setModal({ type: 'delete', car: selectedCar });
  };

  const closeModal = () => setModal({ type: 'none' });

  const handleSuccess = () => {
    setSelectedCar(null);
    refresh();
  };

  return (
    <>
      <Navbar />

      <main className="app-container" id="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Listado de Autos</h1>
            <p className="page-subtitle">{result.totalRecords} autos registrados</p>
          </div>
          <div className="header-actions">
            <button
              className={`btn btn-outline-primary btn-sm ${filtersVisible ? 'active' : ''}`}
              onClick={() => setFiltersVisible(v => !v)}
              aria-expanded={filtersVisible}
              aria-controls="filter-panel"
            >
              <i className="bi bi-sliders me-1" aria-hidden="true" />
              Filtros
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setModal({ type: 'create' })}
            >
              <i className="bi bi-plus-lg me-1" aria-hidden="true" />
              Nuevo Auto
            </button>
          </div>
        </div>

        <div id="filter-panel">
          <FilterPanel visible={filtersVisible} onFilter={applyFilter} />
        </div>

        {error && (
          <div className="alert-error" role="alert">
            <i className="bi bi-exclamation-circle me-2" aria-hidden="true" />
            {error}
            <button className="alert-close" onClick={refresh} aria-label="Reintentar">↻</button>
          </div>
        )}

        <div className="table-card">
          <div className="table-card-header">
            <div className="table-actions">
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={handleEditClick}
                disabled={!selectedCar}
                aria-label="Editar auto seleccionado"
              >
                <i className="bi bi-pencil me-1" aria-hidden="true" />
                Editar
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={handleDeleteClick}
                disabled={!selectedCar}
                aria-label="Eliminar auto seleccionado"
              >
                <i className="bi bi-trash3 me-1" aria-hidden="true" />
                Eliminar
              </button>
            </div>
            {selectedCar && (
              <span className="selected-indicator">
                Seleccionado: <strong>{selectedCar.marca} {selectedCar.modelo}</strong>
              </span>
            )}
          </div>

          <CarTable
            cars={result.data}
            selectedId={selectedCar?.id ?? null}
            onSelect={handleSelect}
            loading={loading}
          />

          <Pagination
            currentPage={result.page}
            totalPages={result.totalPages}
            totalRecords={result.totalRecords}
            pageSize={filter.pageSize}
            onPageChange={goToPage}
          />
        </div>
      </main>

      {modal.type === 'create' && (
        <CarFormModal car={null} onClose={closeModal} onSuccess={handleSuccess} />
      )}
      {modal.type === 'edit' && (
        <CarFormModal car={modal.car} onClose={closeModal} onSuccess={handleSuccess} />
      )}
      {modal.type === 'delete' && (
        <DeleteModal car={modal.car} onClose={closeModal} onSuccess={handleSuccess} />
      )}
    </>
  );
}
