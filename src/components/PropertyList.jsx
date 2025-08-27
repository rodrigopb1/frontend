import React, { useEffect, useMemo, useState } from 'react';
import { fetchProperties } from '../api';
import { normalizeProperty } from '../utils/normalize';
import Filters from './Filters';
import PropertyCard from './PropertyCard';

export default function PropertyList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ name: '', address: '', minPrice: '', maxPrice: '', sort: 'asc' });

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetchProperties();
        const normalized = Array.isArray(res) ? res.map(normalizeProperty) : [];
        setData(normalized);
      } catch (e) {
        setError('No se pudo cargar la lista de propiedades.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    let list = [...data];
    if (filters.name) list = list.filter(p => (p.name || '').toLowerCase().includes(filters.name.toLowerCase()));
    if (filters.address) list = list.filter(p => (p.address || '').toLowerCase().includes(filters.address.toLowerCase()));
    if (filters.minPrice) list = list.filter(p => (p.price ?? 0) >= Number(filters.minPrice));
    if (filters.maxPrice) list = list.filter(p => (p.price ?? 0) <= Number(filters.maxPrice));
    list.sort((a, b) => (filters.sort === 'asc' ? (a.price ?? 0) - (b.price ?? 0) : (b.price ?? 0) - (a.price ?? 0)));
    return list;
  }, [data, filters]);

  if (loading) return <div className="p-6">Cargando propiedades…</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <Filters filters={filters} setFilters={setFilters} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => <PropertyCard key={p.id} property={p} />)}
        {filtered.length === 0 && <p className="text-gray-600">No hay resultados con los filtros actuales.</p>}
      </div>
    </div>
  );
}
