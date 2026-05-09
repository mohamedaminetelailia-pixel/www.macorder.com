export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  calories: number;
  isPopular?: boolean;
}

export const CATEGORIES = [
  "Burgers",
  "Chicken",
  "Fries & Sides",
  "Drinks",
  "Desserts",
  "Breakfast",
  "Happy Meal"
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Big Mac",
    price: 5.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    description: "Two 100% all beef patties, special sauce, lettuce, cheese, pickles, onions on a sesame seed bun.",
    calories: 550,
    isPopular: true
  },
  {
    id: "2",
    name: "Quarter Pounder with Cheese",
    price: 6.49,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop",
    description: "A quarter pound of 100% fresh beef that's cooked when you order.",
    calories: 520,
    isPopular: true
  },
  {
    id: "3",
    name: "McChicken",
    price: 3.99,
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
    description: "Crispy chicken patty topped with shredded lettuce and mayo on a toasted bun.",
    calories: 400
  },
  {
    id: "4",
    name: "Large Fries",
    price: 2.99,
    category: "Fries & Sides",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop",
    description: "World Famous Fries, crispy and golden on the outside, fluffy on the inside.",
    calories: 480,
    isPopular: true
  },
  {
    id: "5",
    name: "10 Piece McNuggets",
    price: 7.49,
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop",
    description: "Our tender, juicy Chicken McNuggets are made with 100% white meat chicken.",
    calories: 420
  },
  {
    id: "6",
    name: "Oreo McFlurry",
    price: 4.49,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bc0?q=80&w=800&auto=format&fit=crop",
    description: "Vanilla soft serve with crushed OREO cookies mixed in.",
    calories: 510,
    isPopular: true
  },
  {
    id: "7",
    name: "Coca-Cola",
    price: 2.19,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?q=80&w=800&auto=format&fit=crop",
    description: "The classic, refreshing dark-colored soda.",
    calories: 150
  },
  {
    id: "8",
    name: "Egg McMuffin",
    price: 4.29,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop",
    description: "A freshly cracked Grade A egg on a toasted English Muffin with butter, Canadian bacon, and American cheese.",
    calories: 310
  }
];

export const DEALS = [
  {
    id: "d1",
    title: "Free Large Fries",
    subtitle: "With $1 minimum purchase",
    code: "MCDFREE",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "d2",
    title: "BOGO Big Mac",
    subtitle: "Buy one, get one for $1",
    code: "BOGOMAC",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop"
  }
];
