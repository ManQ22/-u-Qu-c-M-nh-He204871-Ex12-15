import { useState } from 'react';

export default function TodoList() {
  const [todos, setTodos] = useState(['Học lập trình .NET', 'Học lập trình Java']);
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim()) {
      setTodos([...todos, input.trim()]);
      setInput('');
    }
  };

  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>4. Todo List</h5>
      <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Please input a Task..." />
      <button onClick={handleAdd} style={{ marginLeft: '5px' }}>Add Todo</button>
      <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
        {todos.map((t, i) => (
          <li key={i} style={{ marginBottom: '4px' }}>
            {t} <button onClick={() => setTodos(todos.filter((_, idx) => idx !== i))} style={{ color: 'red', fontSize: '11px', marginLeft: '5px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}