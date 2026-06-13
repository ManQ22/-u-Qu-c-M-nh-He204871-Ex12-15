import { useState } from 'react';

export default function ValidatedInput() {
  const [value, setValue] = useState('');

   const isValid = value.length === 0 || value.length >= 6;

  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>4. Form Input Validation</h5>
      <input 
        type="text" 
        value={value} 
        onChange={e => setValue(e.target.value)} 
        placeholder="Min 6 characters..." 
        style={{ padding: '4px', width: '200px' }}
      />
      {!isValid && (
        <p style={{ color: 'red', margin: '5px 0 0 0', fontSize: '12px', fontWeight: 'bold' }}>
          Dữ liệu phải từ 6 kí tự trở lên!
        </p>
      )}
    </div>
  );
}