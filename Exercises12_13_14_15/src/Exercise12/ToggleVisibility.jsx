import { useState } from 'react';

export default function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>3. Toggle Visibility</h5>
      <button onClick={() => setIsVisible(!isVisible)}>{isVisible ? 'Hide' : 'Show'}</button>
      {isVisible && <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#333' }}>Toggle me!</p>}
    </div>
  );
}