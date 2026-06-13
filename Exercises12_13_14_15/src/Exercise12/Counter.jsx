import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>1. Counter Component</h5>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>Count: {count}</span>
    </div>
  );
}