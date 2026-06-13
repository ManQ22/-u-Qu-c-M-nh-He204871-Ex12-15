// Import Ex12 Components
import Counter from './Exercise12/Counter';
import ControlledInput from './Exercise12/ControlledInput';
import ToggleVisibility from './Exercise12/ToggleVisibility';
import TodoList from './Exercise12/TodoList';
import ColorSwitcher from './Exercise12/ColorSwitcher';
import SearchFilter from './Exercise12/SearchFilter';
import DragDropList from './Exercise12/DragDropList';

// Import Ex13 Components
import UserPosts from './Exercise13/UserPosts';
import CountdownTimer from './Exercise13/CountdownTimer';
import WindowSizeListener from './Exercise13/WindowSizeListener';
import ValidatedInput from './Exercise13/ValidatedInput';

// Import Ex14 Components & Providers
import { ThemeProvider } from './Exercise14/ThemeContext';
import { CartProvider } from './Exercise14/CartContext';
import ThemeComponent from './Exercise14/ThemeComponent';
import DishesList from './Exercise14/DishesList';
import CartComponent from './Exercise14/CartComponent';

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <div style={{ padding: '20px', fontFamily: 'Segoe UI, Arial, sans-serif', maxWidth: '750px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '25px' }}>FPT University - FER202 Lab Workspaces</h2>

          {/* EXERCISES 12 */}
          <fieldset style={{ marginBottom: '25px', borderColor: '#2196f3', borderRadius: '8px', padding: '15px' }}>
            <legend style={{ color: '#2196f3', fontWeight: 'bold', fontSize: '16px', padding: '0 8px' }}>Exercises 12 (useState)</legend>
            <Counter />
            <ControlledInput />
            <ToggleVisibility />
            <TodoList />
            <ColorSwitcher />
            <SearchFilter />
            <DragDropList />
          </fieldset>

          {/* EXERCISES 13 */}
          <fieldset style={{ marginBottom: '25px', borderColor: '#4caf50', borderRadius: '8px', padding: '15px' }}>
            <legend style={{ color: '#4caf50', fontWeight: 'bold', fontSize: '16px', padding: '0 8px' }}>Exercises 13 (useEffect)</legend>
            <UserPosts />
            <CountdownTimer />
            <WindowSizeListener />
            <ValidatedInput />
          </fieldset>

          {/* EXERCISES 14 */}
          <fieldset style={{ marginBottom: '25px', borderColor: '#ff9800', borderRadius: '8px', padding: '15px' }}>
            <legend style={{ color: '#ff9800', fontWeight: 'bold', fontSize: '16px', padding: '0 8px' }}>Exercises 14 (useContext)</legend>
            <ThemeComponent />
            <h5 style={{ margin: '15px 0 8px 0', fontSize: '14px', color: '#555' }}>2 & 3. Simple Cart Application</h5>
            <div style={{ display: 'flex', gap: '15px' }}>
              <DishesList />
              <CartComponent />
            </div>
          </fieldset>

          {/* EXERCISES 15 (Để trống chuẩn bị cho bài sau) */}
          <fieldset style={{ borderColor: '#9c27b0', borderRadius: '8px', padding: '15px' }}>
            <legend style={{ color: '#9c27b0', fontWeight: 'bold', fontSize: '16px', padding: '0 8px' }}>Exercises 15</legend>
            <p style={{ color: '#888', fontStyle: 'italic', margin: '5px 0', fontSize: '14px' }}>Chỗ trống đợi thêm Custom Hooks...</p>
          </fieldset>

        </div>
      </CartProvider>
    </ThemeProvider>
  );
}