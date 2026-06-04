import { useEffect, useState } from 'react';
import Product from './Product';

const Products = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Petición al API requerida
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(error => console.error("Error fetching data:", error));
    }, []);

    return (
        <div>
            <h2>Productos disponibles:</h2>
            <div className='container'>
                {products.length > 0 ? (
                    products.map(p => (
                        // La única vez que usamos props, como indica la tarea
                        <Product key={p.id} {...p} />
                    ))
                ) : (
                    <p>No se han encontrado productos</p>
                )}
            </div>
        </div>
    );
};

export default Products; // Ojo, export default Products;