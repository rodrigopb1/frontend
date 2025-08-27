import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPropertyDetails } from '../api';
import { normalizeDetail } from '../utils/normalize';

// Fallback gris con texto centrado (SVG embebido)
const gray = (label = 'Imagen no disponible') => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
      <rect width="100%" height="100%" fill="#e5e7eb"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
            fill="#6b7280" font-family="Arial, Helvetica, sans-serif" font-size="56">
        ${label}
      </text>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export default function PropertyDetail() {
  const { id } = useParams();
  const [state, setState] = useState({ loading: true, error: '', detail: null });

  useEffect(() => {
    (async () => {
      try {
        setState(s => ({ ...s, loading: true, error: '' }));
        const res = await fetchPropertyDetails(id);
        const norm = normalizeDetail(res);
        setState({ loading: false, error: '', detail: norm });
      } catch (e) {
        setState({ loading: false, error: 'No se pudo cargar el detalle.', detail: null });
      }
    })();
  }, [id]);

  if (state.loading) return <div className="p-6">Cargando detalle…</div>;
  if (state.error)   return <div className="p-6 text-red-600">{state.error}</div>;

  const p = state.detail;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">{p.name}</h1>
        <Link to="/" className="btn">← Volver</Link>
      </div>
      <p className="text-gray-700">{p.address}</p>
      <p className="text-lg font-bold mt-2">Precio: ${new Intl.NumberFormat().format(p.price)}</p>

      <section className="mt-6 card">
        <h2 className="text-xl font-semibold mb-3">Propietario</h2>
        {p.owner?.photo ? (
          <div className="flex gap-4 items-center">
            <img
              src={p.owner.photo || gray(p.owner?.name || 'Propietario')}
              alt={p.owner.name || 'Owner'}
              className="w-16 h-16 rounded-full object-cover"
              onError={(e) => {
                e.currentTarget.onerror = null; // evita loops
                e.currentTarget.src = gray(p.owner?.name || 'Propietario');
              }}
            />
            <div>
              <p className="font-medium">{p.owner.name}</p>
              <p className="text-sm text-gray-600">{p.owner.address}</p>
            </div>
          </div>
        ) : (
          <p className="text-gray-600">Sin datos del propietario.</p>
        )}
      </section>

      <section className="mt-6 card">
        <h2 className="text-xl font-semibold mb-3">Imágenes</h2>
        {p.images?.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {p.images.map((img, idx) => {
              const label = p.name || `Propiedad ${idx + 1}`;
              const src = img?.url || img?.Url || img?.file || img?.File || gray(label);
              return (
                <img
                  key={idx}
                  src={src}
                  alt={`Propiedad ${idx + 1}`}
                  className="w-full h-40 object-cover rounded-lg border"
                  onError={(e) => {
                    e.currentTarget.onerror = null; // evita loops
                    e.currentTarget.src = gray(label);
                  }}
                />
              );
            })}
          </div>
        ) : (
          // Si no hay ninguna, muestra un único bloque gris del mismo tamaño
          <img
            src={gray(p.name)}
            alt="sin-imagen"
            className="w-full h-40 object-cover rounded-lg border"
          />
        )}
      </section>
    </div>
  );
}
