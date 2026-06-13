import { useState } from 'react';

export default function SearchFilter() {
  const items = ['Apple', 'Banana', 'Orange', 'Grapes', 'Mango'];
  const [query, setQuery] = useState('');
  
  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>6. Search Filter</h5>
      <input type="text" placeholder="Search items..." value={query} onChange={e => setQuery(e.target.value)} />
      <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
        {items.filter(item => item.toLowerCase().includes(query.toLowerCase())).map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}