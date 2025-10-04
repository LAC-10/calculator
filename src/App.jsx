import { useState } from 'react';
import './App.css';

const FULL_NAME = "Ljay A. Canlas";
const SECTION = "IT3B";
const SURNAME = "CANLAS";

const App = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('0');

  const calculateResult = () => {
    if (input === '') {
      setResult('0');
      return;
    }
    try {
      let expression = input.replace(/×/g, '*').replace(/÷/g, '/');
      if (expression.match(/[\+\-\*/\.]$/)) {
        expression = expression.slice(0, -1);
      }
      // eslint-disable-next-line no-eval
      let calculatedResult = String(eval(expression));
      setResult(calculatedResult);
      setInput('');
    } catch (e) {
      setResult('Error');
      setInput('');
    }
  };

  const handleButtonClick = (value) => {
    if (value === 'C') {
      setInput('');
      setResult('0');
    } else if (value === '=') {
      calculateResult();
    } else if (value === SURNAME) {
      setInput('');
      setResult(FULL_NAME);
    } else if (['+', '-', '×', '÷'].includes(value)) {
      if (result !== '0' && result !== '' && input === '') {
          setInput(result + value);
          setResult('');
      } else if (input !== '' && !['+', '-', '×', '÷'].includes(input.slice(-1))) {
          setInput(input + value);
      } else if (input !== '' && ['+', '-', '×', '÷'].includes(input.slice(-1))) {
          setInput(input.slice(0, -1) + value);
      }
    } else {
      if (result !== '0' && input === '') {
        setInput(value);
        setResult('');
      } else if (input === '0' && value !== '.') {
        setInput(value);
      }
      else {
        setInput(input + value);
      }
      setResult('');
    }
  };

  const buttons = [
    '7', '8', '9', '÷',
    '4', '5', '6', '×',
    '1', '2', '3', '-',
    'C', '0', '=', '+',
    SURNAME
  ];

  const getButtonClass = (btn) => {
    if (btn === 'C') return 'btn-clear';
    if (btn === '=') return 'btn-equals';
    if (btn === '+') return 'btn-plus';
    if (btn === SURNAME) return 'btn-surname';
    if (['÷', '×', '-'].includes(btn)) return 'btn-operator';
    return 'btn-number';
  };

  return (
    <div className="calculator-container">
      <div className="header-text">
        CALCULATOR OF {FULL_NAME} - {SECTION}
      </div>
      <div className="display-area">
        <div className="current-input">{input}</div>
        <div className="result-display">{result}</div>
      </div>
      <div className="button-grid">
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => handleButtonClick(btn)}
            className={`btn ${getButtonClass(btn)}`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;