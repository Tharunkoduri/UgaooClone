import { useState } from "react";
import { Header } from "./components/header";
import { CartItems } from "./components/cart-items";
import { Routes, Route, Outlet } from "react-router-dom";
import Home from "./components/home";
import { XlPlants } from "./components/XL-Plants";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    setShowCart(true);
  };

  const removeFromCart = (index) => {
    setCart(prev =>
      prev.filter((_, i) => i !== index)
    );
  };

  return (
    <>
      <Header
        cartCount={cart.length}
        setShowCart={setShowCart}
      />

      <Outlet context={{ addToCart }} />


      <CartItems
        cart={cart}
        showCart={showCart}
        setShowCart={setShowCart}
        removeFromCart={removeFromCart}
      />
    </>
  );
}

export default App;