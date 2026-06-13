import { useContext } from 'react';
import { CartContext, initialDishes } from './CartContext';

export default function DishesList() {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{ flex: 1, border: '1px solid #e0e0e0', padding: '10px', borderRadius: '6px', background: '#fff' }}>
      <h6 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#555' }}>Menu Items</h6>
      {initialDishes.map(dish => (
        <div key={dish.id} style={{ fontSize: '13px', marginBottom: '8px', borderBottom: '1px dashed #eee', paddingBottom: '6px', display: 'flex', justifyContent: 'between', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ marginRight: '10px' }}>
            <strong>{dish.name}</strong> - <span style={{ color: '#e91e63', fontWeight: 'bold' }}>${dish.price}</span>
          </div>
          <button 
            onClick={() => addToCart(dish)} 
            style={{ fontSize: '11px', padding: '2px 6px', cursor: 'pointer', borderRadius: '3px', border: '1px solid #ccc' }}
          >
            Add To Cart
          </button>
        </div>
      ))}
    </div>
  );
}