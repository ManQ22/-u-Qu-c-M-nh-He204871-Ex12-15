import { useState } from 'react';

export default function ControlledInput() {
  const [text, setText] = useState('');
  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>2. Controlled Input Field</h5>
      <input type="text" value={text} onChange={e => setText(e.target.value)} placeholder="Type something..." />
      <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>Input text: {text}</p>
    </div>
  );
}