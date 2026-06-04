import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const Product = (product) => {
    const { factor, setIsModalOpen, setSelectedProduct } = useContext(DataContext);

    const handleClick = () => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    // Calculamos el precio multiplicado por el factor ingresado por el usuario
    const precioMultiplicado = (product.price * factor).toFixed(2);

    return (
        <div className="product-card" onClick={handleClick}>
            <div className="img-container">
                <img src={product.image} alt={product.title} />
            </div>
            <h3>{product.title}</h3>
            <p>Q{precioMultiplicado}</p>
        </div>
    );
};

export default Product;