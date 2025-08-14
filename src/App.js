import React, { useState } from 'react';
import './App.css';

function App() {
    const [inputArray, setInputArray] = useState('');
    const [uniqueElements, setUniqueElements] = useState([]);

    const findUniqueElements = (array) => {
        const numbers = array.split(',').map(Number);
        const uniqueSet = new Set(numbers);
        const unique = [...uniqueSet].filter(item => numbers.indexOf(item) === numbers.lastIndexOf(item));
        return unique;
    };

    const handleButtonClick = () => {
        const unique = findUniqueElements(inputArray);
        setUniqueElements(unique);
    };

    return (
        <div className="container">
            <h1>Unique Elements Finder</h1>
            <input 
                type="text" 
                value={inputArray} 
                onChange={(e) => setInputArray(e.target.value)} 
                placeholder="Enter numbers (comma-separated)" 
            />
            <button onClick={handleButtonClick}>Find Unique Elements</button>
            <div id="result">
                {uniqueElements.length > 0 && (
                    <p>Unique Elements: {uniqueElements.join(', ')}</p>
                )}
            </div>
        </div>
    );
}

export default App;