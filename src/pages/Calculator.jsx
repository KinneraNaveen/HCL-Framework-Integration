import { useState } from 'react';
import '../styles/Calculator.css';

const Calculator = () => {
    const [current, setCurrent] = useState('0');
    const [previous, setPrevious] = useState(null);
    const [op, setOp] = useState(null);

    const compute = () => {
        if (!op || previous === null) return;
        const a = parseFloat(previous);
        const b = parseFloat(current);
        let r = 0;
        if (op === '+') r = a + b;
        else if (op === '-') r = a - b;
        else if (op === '*') r = a * b;
        else if (op === '/') r = b === 0 ? 'Error' : a / b;

        setCurrent(String(r));
        setPrevious(null);
        setOp(null);
    };

    const clearAll = () => {
        setCurrent('0');
        setPrevious(null);
        setOp(null);
    };

    const del = () => {
        setCurrent(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
    };

    const handlePress = (val) => {
        if (/^\d$/.test(val)) {
            setCurrent(prev => prev === '0' ? val : prev + val);
        } else if (val === '.') {
            if (!current.includes('.')) setCurrent(prev => prev + '.');
        } else if (['+', '-', '*', '/'].includes(val)) {
            setPrevious(current);
            setOp(val);
            setCurrent('0');
        } else if (val === '=') {
            compute();
        } else if (val === 'C') {
            clearAll();
        }
    };

    return (
        <div className="calculator-container">
            <div className="calculator">
                <div className="display">
                    <div className="previous">{previous} {op}</div>
                    <div className="current">{current}</div>
                </div>
                <div className="keys">
                    <button className="span-two" onClick={clearAll}>C</button>

                    <button data-action="operator" onClick={() => handlePress('/')}>/</button>

                    <button onClick={() => handlePress('7')}>7</button>
                    <button onClick={() => handlePress('8')}>8</button>
                    <button onClick={() => handlePress('9')}>9</button>
                    <button data-action="operator" onClick={() => handlePress('*')}>*</button>

                    <button onClick={() => handlePress('4')}>4</button>
                    <button onClick={() => handlePress('5')}>5</button>
                    <button onClick={() => handlePress('6')}>6</button>
                    <button data-action="operator" onClick={() => handlePress('-')}>-</button>

                    <button onClick={() => handlePress('1')}>1</button>
                    <button onClick={() => handlePress('2')}>2</button>
                    <button onClick={() => handlePress('3')}>3</button>
                    <button data-action="operator" onClick={() => handlePress('+')}>+</button>

                    <button onClick={() => handlePress('0')}>0</button>
                    <button data-action="decimal" onClick={() => handlePress('.')}>.</button>
                    <button data-action="equals" className="span-two" onClick={() => handlePress('=')}>=</button>
                </div>
            </div>
        </div>
    );
};

export default Calculator;
