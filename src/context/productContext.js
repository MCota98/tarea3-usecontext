import { createContext, useContext } from 'react';

// Crear el contexto
export const ProductContext = createContext();

// Hook personalizado
export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext debe usarse dentro de DataProvider');
  }
  return context;
};