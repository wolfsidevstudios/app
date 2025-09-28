import { Store, Item } from '../types';

const pizzaItems: Item[] = [
  { id: 'p1', name: 'Pepperoni Pizza', description: 'Classic pepperoni, mozzarella, tomato sauce.', price: 15.99, imageUrl: 'https://via.placeholder.com/150/FF5733/FFFFFF?text=Pepperoni' },
  { id: 'p2', name: 'Margherita Pizza', description: 'Fresh mozzarella, basil, tomato sauce.', price: 14.50, imageUrl: 'https://via.placeholder.com/150/33FF57/FFFFFF?text=Margherita' },
  { id: 'p3', name: 'Veggie Supreme', description: 'Onions, peppers, mushrooms, olives.', price: 16.75, imageUrl: 'https://via.placeholder.com/150/3366FF/FFFFFF?text=Veggie' },
];

const burgerItems: Item[] = [
  { id: 'b1', name: 'Classic Cheeseburger', description: 'Beef patty, cheddar, lettuce, tomato, onion.', price: 12.00, imageUrl: 'https://via.placeholder.com/150/FFC300/FFFFFF?text=Cheeseburger' },
  { id: 'b2', name: 'Spicy Chicken Burger', description: 'Crispy chicken, hot sauce, coleslaw.', price: 11.50, imageUrl: 'https://via.placeholder.com/150/DAF7A6/FFFFFF?text=Chicken' },
  { id: 'b3', name: 'Vegan Burger', description: 'Plant-based patty, avocado, vegan mayo.', price: 13.25, imageUrl: 'https://via.placeholder.com/150/C70039/FFFFFF?text=Vegan' },
];

const sushiItems: Item[] = [
  { id: 's1', name: 'Salmon Nigiri', description: 'Fresh salmon on seasoned rice.', price: 7.00, imageUrl: 'https://via.placeholder.com/150/900C3F/FFFFFF?text=Nigiri' },
  { id: 's2', name: 'California Roll', description: 'Crab, avocado, cucumber, sesame seeds.', price: 9.50, imageUrl: 'https://via.placeholder.com/150/581845/FFFFFF?text=California' },
  { id: 's3', name: 'Spicy Tuna Roll', description: 'Tuna, spicy mayo, cucumber.', price: 10.00, imageUrl: 'https://via.placeholder.com/150/FF5733/FFFFFF?text=SpicyTuna' },
];

export const mockStores: Store[] = [
  {
    id: 'store1',
    name: 'Pizza Palace',
    description: 'Delicious pizzas made with fresh ingredients.',
    rating: 4.8,
    imageUrl: 'https://via.placeholder.com/300/FF5733/FFFFFF?text=PizzaPalace',
    menuItems: pizzaItems,
  },
  {
    id: 'store2',
    name: 'Burger Joint',
    description: 'Juicy burgers and crispy fries.',
    rating: 4.5,
    imageUrl: 'https://via.placeholder.com/300/FFC300/FFFFFF?text=BurgerJoint',
    menuItems: burgerItems,
  },
  {
    id: 'store3',
    name: 'Sushi Express',
    description: 'Authentic Japanese sushi and rolls.',
    rating: 4.7,
    imageUrl: 'https://via.placeholder.com/300/900C3F/FFFFFF?text=SushiExpress',
    menuItems: sushiItems,
  },
];
