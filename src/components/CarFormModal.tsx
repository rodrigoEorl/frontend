import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { Car, CarFormData } from '../types/car';
import { TIPOS_AUTO, TRANSMISIONES, COMBUSTIBLES, COLORES } from '../types/car';
import { carService } from '../services/carService';

interface Props {
  car?: Car | null;
  onClose: () => void;
  onSuccess: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const CarFormModal: React.FC<Props> = ({ car, onClose, onSuccess }) => {
  const isEdit = !!car;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CarFormData>({
    defaultValues: {
      cantidadAsientos: 5,
      año: CURRENT_YEAR,
    },
  });

  useEffect(() => {
    if (car) {
      reset({
        marca: car.marca,
        modelo: car.modelo,
        año: car.año,
        tipoAuto: car.tipoAuto,
        cantidadAsientos: car.cantidadAsientos,
        color: car.color,
        transmision: car.transmision ?? '',
        combustible: car.combustible ?? '',
        precio: car.precio,
        placa: car.placa ?? '',
      });
    } else {
      reset({ cantidadAsientos: 5, año: CURRENT_YEAR });
    }
  }, [car, reset]);

  const onSubmit = async (data: CarFormData) => {
    try {
      // Clean empty strings to undefined
      const payload: CarFormData = {
        ...data,
        transmision: data.transmision || undefined,
        combustible: data.combustible || undefined,
        placa: data.placa || undefined,
        precio: data.precio ? Number(data.precio) : undefined,
      };
      if (isEdit && car) {
        await carService.update(car.id, payload);
      } else {
        await carService.create(payload);
      }
      onSuccess();
      onClose();
    } catch (e) {
      alert((e as Error).message);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-box">
        <div className="modal-header">
          <h5 id="modal-title">{isEdit ? 'Editar Auto' : 'Nuevo Auto'}</h5>
          <button className="btn-close" onClick={onClose} aria-label="Cerrar" />
        </div>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="modal-body">
            <div className="form-grid">

              {/* Marca */}
              <div className="form-group">
                <label htmlFor="marca">Marca <span aria-hidden>*</span></label>
                <input id="marca" className={`form-control ${errors.marca ? 'is-invalid' : ''}`}
                  {...register('marca', { required: 'La marca es obligatoria', maxLength: { value: 100, message: 'Máx. 100 caracteres' } })} />
                {errors.marca && <span className="error-msg" role="alert">{errors.marca.message}</span>}
              </div>

              {/* Modelo */}
              <div className="form-group">
                <label htmlFor="modelo">Modelo <span aria-hidden>*</span></label>
                <input id="modelo" className={`form-control ${errors.modelo ? 'is-invalid' : ''}`}
                  {...register('modelo', { required: 'El modelo es obligatorio', maxLength: { value: 100, message: 'Máx. 100 caracteres' } })} />
                {errors.modelo && <span className="error-msg" role="alert">{errors.modelo.message}</span>}
              </div>

              {/* Año */}
              <div className="form-group">
                <label htmlFor="año">Año <span aria-hidden>*</span></label>
                <input id="año" type="number" className={`form-control ${errors.año ? 'is-invalid' : ''}`}
                  {...register('año', { required: 'El año es obligatorio', min: { value: 1886, message: 'Mín. 1886' }, max: { value: CURRENT_YEAR + 1, message: `Máx. ${CURRENT_YEAR + 1}` }, valueAsNumber: true })} />
                {errors.año && <span className="error-msg" role="alert">{errors.año.message}</span>}
              </div>

              {/* Tipo */}
              <div className="form-group">
                <label htmlFor="tipoAuto">Tipo de auto <span aria-hidden>*</span></label>
                <select id="tipoAuto" className={`form-control ${errors.tipoAuto ? 'is-invalid' : ''}`}
                  {...register('tipoAuto', { required: 'El tipo es obligatorio' })}>
                  <option value="">— Seleccionar —</option>
                  {TIPOS_AUTO.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.tipoAuto && <span className="error-msg" role="alert">{errors.tipoAuto.message}</span>}
              </div>

              {/* Asientos */}
              <div className="form-group">
                <label htmlFor="cantidadAsientos">Asientos <span aria-hidden>*</span></label>
                <input id="cantidadAsientos" type="number" className={`form-control ${errors.cantidadAsientos ? 'is-invalid' : ''}`}
                  {...register('cantidadAsientos', { required: 'Campo obligatorio', min: { value: 1, message: 'Mín. 1' }, max: { value: 20, message: 'Máx. 20' }, valueAsNumber: true })} />
                {errors.cantidadAsientos && <span className="error-msg" role="alert">{errors.cantidadAsientos.message}</span>}
              </div>

              {/* Color */}
              <div className="form-group">
                <label htmlFor="color">Color <span aria-hidden>*</span></label>
                <select id="color" className={`form-control ${errors.color ? 'is-invalid' : ''}`}
                  {...register('color', { required: 'El color es obligatorio' })}>
                  <option value="">— Seleccionar —</option>
                  {COLORES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.color && <span className="error-msg" role="alert">{errors.color.message}</span>}
              </div>

              {/* Transmisión */}
              <div className="form-group">
                <label htmlFor="transmision">Transmisión</label>
                <select id="transmision" className="form-control" {...register('transmision')}>
                  <option value="">— Seleccionar —</option>
                  {TRANSMISIONES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Combustible */}
              <div className="form-group">
                <label htmlFor="combustible">Combustible</label>
                <select id="combustible" className="form-control" {...register('combustible')}>
                  <option value="">— Seleccionar —</option>
                  {COMBUSTIBLES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Precio */}
              <div className="form-group">
                <label htmlFor="precio">Precio (USD)</label>
                <input id="precio" type="number" step="0.01" className="form-control"
                  {...register('precio', { min: { value: 0, message: 'Debe ser positivo' }, valueAsNumber: true })} />
                {errors.precio && <span className="error-msg" role="alert">{errors.precio.message}</span>}
              </div>

              {/* Placa */}
              <div className="form-group">
                <label htmlFor="placa">Placa</label>
                <input id="placa" className="form-control" placeholder="Ej: ABC-123"
                  {...register('placa', { maxLength: { value: 50, message: 'Máx. 50 caracteres' } })} />
                {errors.placa && <span className="error-msg" role="alert">{errors.placa.message}</span>}
              </div>

            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Guardando...' : isEdit ? 'Guardar cambios' : 'Crear auto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
