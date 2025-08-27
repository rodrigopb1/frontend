import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Filters from '../components/Filters';

describe('Filters', () => {
  it('renderiza inputs de filtros', () => {
    render(<Filters filters={{ name:'', address:'', minPrice:'', maxPrice:'', sort:'asc' }} setFilters={vi.fn()} />);
    expect(screen.getByPlaceholderText(/Nombre de propiedad/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Dirección/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Precio mínimo/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Precio máximo/i)).toBeInTheDocument();
  });
});
