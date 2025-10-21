import React, { useRef, useEffect, useState } from 'react';

const AutoWidthInput: React.FC = () => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [inputValue, setInputValue] = useState('');
  const [inputWidth, setInputWidth] = useState(1);

  useEffect(() => {
    if (spanRef.current) {
      setInputWidth(spanRef.current.offsetWidth + 2); // Добавляем небольшой отступ
    }
  }, [inputValue]);

  return (
    <div style={{ position: 'relative' }}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ width: inputWidth }}
      />
      <span
        ref={spanRef}
        style={{
          position: 'absolute',
          visibility: 'hidden',
          whiteSpace: 'pre',
          fontSize: '16px',
          fontFamily: 'Arial',
        }}
      >
        {inputValue || ' '}
      </span>
    </div>
  );
};

export default AutoWidthInput;
