import React from 'react';
import { Store } from '../types';
import StoreCard from './StoreCard';

interface StoreListProps {
  stores: Store[];
  onSelectStore: (store: Store) => void;
}

const StoreList: React.FC<StoreListProps> = ({ stores, onSelectStore }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {stores.map((store) => (
        <StoreCard key={store.id} store={store} onSelectStore={onSelectStore} />
      ))}
    </div>
  );
};

export default StoreList;
