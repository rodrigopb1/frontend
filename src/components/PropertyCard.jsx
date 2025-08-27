import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchPropertyDetails } from '../api';
import Modal from './Modal';

const money = (n) => new Intl.NumberFormat('es-CO').format(n ?? 0);
const fallback = (name) =>
  `https://placehold.co/1200x675?text=${encodeURIComponent(name ?? 'Propiedad')}`;

export default function PropertyCard({ property }) {
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const id =
    property?.id ??
    property?._id ??
    property?.idProperty ??
    property?.IdProperty ??
    null;

  const onShowImages = async () => {
    setOpen(true);
    setLoading(true);
    setError('');
    try {
      if (!id) throw new Error('ID de propiedad no disponible');
      const detail = await fetchPropertyDetails(id);
      const imgs = (detail?.images ?? detail?.Images ?? [])
        .map(i => i?.url ?? i?.Url ?? i?.file ?? i?.File)
        .filter(Boolean)
        .slice(0, 3);
      setImages(imgs);
    } catch {
      setError('No se pudieron cargar las imágenes.');
    } finally {
      setLoading(false);
    }
  };

  const title = property?.Name ?? property?.name ?? 'Propiedad';
  const address = property?.Address ?? property?.address ?? '';
  const price = property?.Price ?? property?.price ?? 0;
  const year = property?.Year ?? property?.year ?? '-';
  const preview = property?.previewImage || fallback(title);

  return (
    <div className="h-full rounded-2xl shadow border bg-white flex flex-col">
      <div className="w-full aspect-[16/9] overflow-hidden rounded-t-2xl">
        <img
          src={preview}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.src = fallback(title); }}
        />
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-600">{address}</p>
        <p className="mt-1 font-extrabold">${money(price)}</p>
        <p className="text-sm text-gray-500">Año: {year}</p>

        <div className="mt-3 flex gap-2">
          <button onClick={onShowImages} className="btn btn-primary">Ver imágenes</button>
          <Link
            to={id ? `/property/${id}` : '#'}
            className="btn btn-success"
            aria-disabled={!id}
            onClick={(e) => { if (!id) e.preventDefault(); }}
          >
            Más detalles
          </Link>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Imágenes de la propiedad">
        {loading && <p>Cargando...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {images.length > 0 ? (
              images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`img-${i}`}
                  className="w-full h-40 object-cover rounded-lg border"
                  onError={(e) => { e.currentTarget.src = fallback(title); }}
                />
              ))
            ) : (
              <p className="text-gray-600">No hay imágenes.</p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
