import React from 'react';
import type { Car } from '../types/car';
import { carService } from '../services/carService';

interface Props {
  car: Car;
  onClose: () => void;
  onSuccess: () => void;
}

export const DeleteModal: React.FC<Props> = ({ car, onClose, onSuccess }) => {
  const [loading, setLoading] = React.useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await carService.delete(car.id);
      onSuccess();
      onClose();
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="delete-title">
      <div className="modal-box modal-box--sm">
        <div className="modal-header">
          <h5 id="delete-title">Eliminar Auto</h5>
          <button className="btn-close" onClick={onClose} aria-label="Cerrar" />
        </div>
        <div className="modal-body">
          <p>
            ¿Estás seguro de que deseas eliminar el auto{' '}
            <strong>{car.marca} {car.modelo} ({car.año})</strong>?
          </p>
          <p className="text-muted small">Esta acción no se puede deshacer.</p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancelar</button>
          <button className="btn btn-danger" onClick={handleDelete} disabled={loading}>
            {loading ? 'Eliminando...' : 'Eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
};
