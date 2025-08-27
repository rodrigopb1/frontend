import { screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { renderWithRouter } from './test-utils';
import PropertyList from '../components/PropertyList';

vi.mock('../api', () => ({
  fetchProperties: vi.fn().mockResolvedValue([
    { IdProperty: '1', Name: 'Luxury Villa', Address: '123 Beverly Hills, LA', Price: 1200000, Year: 2018 },
    { IdProperty: '2', Name: 'Downtown Apartment', Address: '456 Wall St, New York', Price: 850000, Year: 2020 }
  ])
}));

describe('PropertyList', () => {
  it('muestra filtros y lista', async () => {
    renderWithRouter(<PropertyList />);
    expect(await screen.findByText(/Propiedades/i)).toBeInTheDocument();

    expect(screen.getByPlaceholderText(/Nombre de propiedad/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Dirección/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Precio mínimo/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Precio máximo/i)).toBeInTheDocument();

    expect(await screen.findByText(/Luxury Villa/i)).toBeInTheDocument();
    expect(screen.getByText(/Downtown Apartment/i)).toBeInTheDocument();

    const verBtns = screen.getAllByRole('button', { name: /Ver imágenes/i });
    expect(verBtns.length).toBeGreaterThan(0);
    const detallesLinks = screen.getAllByRole('link', { name: /Más detalles/i });
    expect(detallesLinks.length).toBeGreaterThan(0);
  });
});
