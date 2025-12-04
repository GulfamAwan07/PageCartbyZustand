import React from "react";
import "./App.css";
import ProductsUI from "./zustand/ProductsUI";
import Cart from "./zustand/cart";


function App() {
  

  return (
    <div>
    <div>
        <ProductsUI />
    </div>
    <div className="w-96">
      <Cart />
    </div>
    </div>
  );
}

export default App;
