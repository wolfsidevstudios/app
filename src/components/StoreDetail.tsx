import React from 'react';
import { Store, Item } from '../types';
import ItemCard from './ItemCard';

interface StoreDetailProps {
  store: Store;
  onAddItemToCart: (item: Item) => void;
  onBackToHome: () => void;
}

const StoreDetail: React.FC<StoreDetailProps> = ({ store, onAddItemToCart, onBackToHome }) => {
  return (
    <div className="p-6">
      <button
        onClick={onBackToHome}
        className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-full mb-4 flex items-center transition-colors duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Back to Stores
      </button>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-3xl font-bold mb-2">{store.name}</h2>
        <p className="text-gray-700 mb-4">{store.description}</p>
        <div className="flex items-center text-yellow-500 mb-4">
          <span className="mr-1">⭐</span> {store.rating}
        </div>
        <img src={store.imageUrl || 'https://via.placeholder.com/600x200?text=StoreBanner'} alt={store.name} className="w-full h-48 object-cover rounded-md" />
      </div>

      <h3 className="text-2xl font-bold mb-4">Menu</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {store.menuItems.map((item) => (
          <ItemCard key={item.id} item={item} onAddItemToCart={onAddItemToCart} />
        ))}
      </div>
    </div>
  );
};

export default StoreDetail;
