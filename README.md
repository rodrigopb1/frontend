# Frontend Real Estate (React 18.3.1 + Vite + Tailwind + Vitest)

## Requisitos
- Node.js 18+
- Backend en:
  - `http://localhost:5199/api/Property`
  - `http://localhost:5199/api/Property/{id}/details`

## Instalación
```bash
npm install
```

## Desarrollo
```bash
npm run dev
```

## Pruebas
```bash
npm run test
```

## Funcionalidad
- Lista con filtros (nombre, dirección, rango de precios) y ordenamiento (asc/desc).
- Botón **Ver imágenes** abre modal con 3 imágenes (vía endpoint de detalle).
- Botón **Más detalles** muestra 3 imágenes y foto del Owner.
- Tests con Vitest + React Testing Library; se incluye `renderWithRouter` para componentes con `<Link>`.
