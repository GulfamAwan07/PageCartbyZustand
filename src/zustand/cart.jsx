import React from "react";
import { useCartStore } from "./CartStore";

function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCartStore();

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart ({getTotalItems()} items)</h2>
      
      {cart.length === 0 ? (
        <p className="text-red-500">Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-4 border-b py-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded" />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-green-600">{item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="text-xl px-2 py-1 bg-gray-200 rounded-full"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="text-xl px-2 py-1 bg-gray-200 rounded-full"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-green-500 hover:text-red-700 text-xl font-semibold"
              >
                Remove
              </button>
            </div>
          ))}
          
          <div className="mt-4">
            <p className="text-xl font-bold">Total: {getTotalPrice()}RS</p>
            <button
              onClick={clearCart}
              className="mt-2 px-4 py-2 bg-green-500 text-white  hover:bg-red-600 rounded-full"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;