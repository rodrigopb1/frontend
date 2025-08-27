import React from 'react';

export default function Filters({ filters, setFilters }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3 card mb-6">
      <input className="input" placeholder="Nombre de propiedad" value={filters.name}
        onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
      <input className="input" placeholder="Dirección" value={filters.address}
        onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
      <input className="input" type="number" placeholder="Precio mínimo" value={filters.minPrice}
        onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })} />
      <input className="input" type="number" placeholder="Precio máximo" value={filters.maxPrice}
        onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
      <select className="select" value={filters.sort}
        onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
        <option value="asc">Precio: menor → mayor</option>
        <option value="desc">Precio: mayor → menor</option>
      </select>
    </div>
  );
}
