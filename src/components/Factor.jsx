import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

const Factor = () => {
    const { factor, setFactor } = useContext(DataContext);

    return (
        <div className="factor-container">
            <label>Multiplicador:</label>
            <br />
            <input 
                type="number" 
                value={factor} 
                onChange={(e) => setFactor(Number(e.target.value))} 
            />
        </div>
    );
};

export default Factor;