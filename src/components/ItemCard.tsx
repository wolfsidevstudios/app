import React from 'react';
import { Item } from '../types';

interface ItemCardProps {
  item: Item;
  onAddItemToCart: (item: Item) => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onAddItemToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4">
      <img src={item.imageUrl || 'https://via.placeholder.com/80x80?text=Item'} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
      <div className="flex-grow">
        <h4 className="text-lg font-semibold">{item.name}</h4>
        <p className="text-gray-600 text-sm">{item.description}</p>
        <p className="text-green-700 font-bold mt-1">${item.price.toFixed(2)}</p>
      </div>
      <button
        onClick={() => onAddItemToCart(item)}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm transition-colors duration-200"
      >
        Add
      </button>
    </div>
  );
};

export default ItemCard;
