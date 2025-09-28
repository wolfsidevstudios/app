import React, { useState } from 'react';
import Header from './components/Header';
import StoreList from './components/StoreList';
import StoreDetail from './components/StoreDetail';
import Cart from './components/Cart';
import { mockStores } from './data/mockData';
import { Store, Item, CartItem } from './types';

type Page = 'home' | 'store';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleSelectStore = (store: Store) => {
    setSelectedStore(store);
    setCurrentPage('store');
  };

  const handleBackToHome = () => {
    setSelectedStore(null);
    setCurrentPage('home');
  };

  const handleAddItemToCart = (item: Item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.item.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { item, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    setCart((prevCart) => {
      if (quantity <= 0) {
        return prevCart.filter((cartItem) => cartItem.item.id !== itemId);
      }
      return prevCart.map((cartItem) =>
        cartItem.item.id === itemId ? { ...cartItem, quantity } : cartItem
      );
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((cartItem) => cartItem.item.id !== itemId));
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty. Please add items before placing an order.');
      return;
    }
    alert('Order placed successfully! Your items will be delivered soon.');
    setCart([]); // Clear the cart after placing an order
    handleBackToHome(); // Optionally go back to home after order
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header title="Modern Delivery App" />
      <main className="flex-grow container mx-auto p-4 pt-20 flex flex-col md:flex-row">
        <div className="flex-grow">
          {currentPage === 'home' && (
            <StoreList stores={mockStores} onSelectStore={handleSelectStore} />
          )}
          {currentPage === 'store' && selectedStore && (
            <StoreDetail
              store={selectedStore}
              onAddItemToCart={handleAddItemToCart}
              onBackToHome={handleBackToHome}
            />
          )}
        </div>
        <div className="md:w-96 mt-8 md:mt-0">
          <Cart
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onPlaceOrder={handlePlaceOrder}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
