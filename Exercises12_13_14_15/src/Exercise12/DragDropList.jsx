import { useState } from 'react';

export default function DragDropList() {
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']);
  const [draggedItem, setDraggedItem] = useState(null);

  const handleDragStart = (index) => setDraggedItem(index);

  const handleDrop = (index) => {
    const updated = [...items];
    const [moved] = updated.splice(draggedItem, 1);
    updated.splice(index, 0, moved);
    setItems(updated);
    setDraggedItem(null);
  };

  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <h5 style={{ margin: '0 0 8px 0' }}>7. Drag and Drop List</h5>
      <ul style={{ paddingLeft: '20px', margin: 0 }}>
        {items.map((item, index) => (
          <li 
            key={item} 
            draggable 
            onDragStart={() => handleDragStart(index)}
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(index)}
            style={{ cursor: 'move', background: '#f0f0f0', padding: '6px', margin: '4px 0', width: '120px', listStyleType: 'none', border: '1px dashed #ccc', borderRadius: '4px', textAlign: 'center' }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}