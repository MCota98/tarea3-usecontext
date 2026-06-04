import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const ModalProduct = () => {
    const { isModalOpen, setIsModalOpen, selectedProduct, factor } = useContext(DataContext);

    // Si el modal está cerrado o no hay producto, no renderiza nada
    if (!isModalOpen || !selectedProduct) return null;

    // El precio deberá tener el factor multiplicativo obtenido del contexto
    const precioMultiplicado = (selectedProduct.price * factor).toFixed(2);

    return (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            {/* El e.stopPropagation() evita que se cierre si das click dentro de la tarjeta blanca */}
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <img src={selectedProduct.image} alt={selectedProduct.title} />
                <h2>{selectedProduct.title}</h2>
                <p>{selectedProduct.description}</p>
                <p className="modal-price">Q{precioMultiplicado}</p>
            </div>
        </div>
    );
};

export default ModalProduct;