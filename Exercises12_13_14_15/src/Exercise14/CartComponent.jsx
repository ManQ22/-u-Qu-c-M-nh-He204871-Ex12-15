import { useContext } from 'react';
import { CartContext } from './CartContext';

export default function CartComponent() {
  const { cartItems, removeFromCart, clearCart, totalItems, totalPrice } = useContext(CartContext);

  return (
    <div style={{ flex: 1, background: '#fcfcfc', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }}>
      <h6 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Your Cart ({totalItems} món)</h6>
      {cartItems.length === 0 ? (
        <p style={{ fontSize: '12px', color: '#999', margin: 0 }}>Giỏ hàng trống.</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{ fontSize: '13px', marginBottom: '6px', display: 'flex', justifyContent: 'space-between' }}>
              <span>{item.name} <b>(x{item.quantity})</b></span>
              <button 
                onClick={() => removeFromCart(item.id)} 
                style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}
              >
                [X]
              </button>
            </div>
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid #ddd', margin: '8px 0' }} />
          <p style={{ fontSize: '14px', fontWeight: 'bold', margin: '6px 0' }}>Total: ${totalPrice}</p>
          <button onClick={clearCart} style={{ fontSize: '11px', padding: '3px 8px', cursor: 'pointer', background: '#f5f5f5', border: '1px solid #ccc', borderRadius: '3px' }}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}