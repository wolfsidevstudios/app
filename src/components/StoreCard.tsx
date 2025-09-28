import React from 'react';
import { Store } from '../types';

interface StoreCardProps {
  store: Store;
  onSelectStore: (store: Store) => void;
}

const StoreCard: React.FC<StoreCardProps> = ({ store, onSelectStore }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
      onClick={() => onSelectStore(store)}
    >
      <img src={store.imageUrl || 'https://via.placeholder.com/300x150?text=Store'} alt={store.name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-1">{store.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{store.description}</p>
        <div className="flex items-center text-yellow-500">
          <span className="mr-1">⭐</span> {store.rating}
        </div>
      </div>
    </div>
  );
};

export default StoreCard;
