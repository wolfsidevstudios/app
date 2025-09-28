import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onPlaceOrder: () => void;
}

const Cart: React.FC<CartProps> = ({ cart, onUpdateQuantity, onRemoveItem, onPlaceOrder }) => {
  const total = cart.reduce((sum, cartItem) => sum + cartItem.item.price * cartItem.quantity, 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky bottom-0 md:static md:ml-6 md:w-80 lg:w-96 flex-shrink-0">
      <h3 className="text-2xl font-bold mb-4">Your Cart</h3>
      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-4 mb-4 max-h-60 overflow-y-auto">
            {cart.map((cartItem) => (
              <li key={cartItem.item.id} className="flex items-center justify-between">
                <div className="flex-grow">
                  <p className="font-semibold">{cartItem.item.name}</p>
                  <p className="text-gray-600 text-sm">${cartItem.item.price.toFixed(2)} x {cartItem.quantity}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onUpdateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                    disabled={cartItem.quantity <= 1}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-50"
                  >
                    -
                  </button>
                  <span>{cartItem.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-7 h-7 rounded-full flex items-center justify-center"
                  >
                    +
                  </button>
                  <button
                    onClick={() => onRemoveItem(cartItem.item.id)}
                    className="text-red-500 hover:text-red-700 ml-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-between items-center border-t pt-4 mt-4">
            <span className="text-xl font-bold">Total:</span>
            <span className="text-xl font-bold">${total.toFixed(2)}</span>
          </div>
          <button
            onClick={onPlaceOrder}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg mt-4 transition-colors duration-200"
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
