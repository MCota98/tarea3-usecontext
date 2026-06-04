/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from 'react';

// Creamos el contexto
export const DataContext = createContext();

// Creamos el Provider
export const DataProvider = ({ children }) => {
    // Estados globales que pide la tarea
    const [factor, setFactor] = useState(20); 
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <DataContext.Provider value={{
            factor, setFactor,
            isModalOpen, setIsModalOpen,
            selectedProduct, setSelectedProduct
        }}>
            {children}
        </DataContext.Provider>
    );
};