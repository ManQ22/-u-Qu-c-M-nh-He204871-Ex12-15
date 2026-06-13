import { useState } from 'react';

export default function ColorSwitcher() {
  const [color, setColor] = useState('');
  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>5. Color Switcher</h5>
      <select value={color} onChange={e => setColor(e.target.value)}>
        <option value="">Select a color</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="yellow">Yellow</option>
      </select>
      <div style={{ width: '40px', height: '40px', backgroundColor: color || 'transparent', border: '1px solid #000', marginTop: '8px' }}></div>
    </div>
  );
}