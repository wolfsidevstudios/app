export interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
}

export interface Store {
  id: string;
  name: string;
  description: string;
  rating: number;
  imageUrl?: string;
  menuItems: Item[];
}

export interface CartItem {
  item: Item;
  quantity: number;
}
