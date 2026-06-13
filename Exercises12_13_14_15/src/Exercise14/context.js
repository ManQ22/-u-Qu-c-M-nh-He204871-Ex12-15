import { createContext } from 'react';

// --- Phần của Theme ---
export const ThemeContext = createContext();
export const themes = {
  light: { foreground: "#000000", background: "#eeeeee" },
  dark: { foreground: "#ffffff", background: "#61dafb" }
};

// --- Phần của Giỏ hàng (Mới thêm vào) ---
export const CartContext = createContext();

export const initialDishes = [
  { id: 0, name: "Uthappizza", price: 4.99 },
  { id: 1, name: "Zucchipakoda", price: 1.99 },
  { id: 2, name: "Vadonut", price: 1.99 },
  { id: 3, name: "ElaiCheese Cake", price: 2.99 }
];