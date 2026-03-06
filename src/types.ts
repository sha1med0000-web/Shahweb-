export interface MenuItem {
  name: string;
  price: string;
  category: string;
  isVeg: boolean;
  isSeasonal?: boolean;
}

export interface Review {
  text: string;
  author?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  { category: 'Starters', name: 'Paneer Chilli', price: '₹320', isVeg: true },
  { category: 'Starters', name: 'Crispy Chilli Baby Corn', price: '₹310', isVeg: true },
  { category: 'Starters', name: 'Veg Manchurian', price: '₹290', isVeg: true },
  { category: 'Starters', name: 'Paneer 65', price: '₹320', isVeg: true },
  { category: 'Starters', name: 'Chicken Lollipop (6 Pcs)', price: '₹320', isVeg: false },
  { category: 'Starters', name: 'Red Pepper Chicken', price: '₹340', isVeg: false },
  { category: 'Soups', name: 'Veg Manchow Soup', price: '₹160', isVeg: true },
  { category: 'Soups', name: 'Veg Lemon Coriander Soup', price: '₹160', isVeg: true },
  { category: 'Soups', name: 'Veg Hot & Sour Soup', price: '₹160', isVeg: true },
  { category: 'Soups', name: 'Cream of Mushroom', price: '₹180', isVeg: true },
  { category: 'Cafe Favorites', name: 'Keema Pav', price: 'Seasonal', isVeg: false, isSeasonal: true },
  { category: 'Cafe Favorites', name: 'The Green Team Club', price: 'Seasonal', isVeg: true, isSeasonal: true },
  { category: 'Beverages', name: 'Café 7 Caramel Coffee', price: 'Varies', isVeg: true },
  { category: 'Beverages', name: 'Darjeeling Tea', price: 'Varies', isVeg: true },
];

export const REVIEWS: Review[] = [
  {
    text: "One of the favorite hangout points among students and youth in Guwahati. The white walls and simple furniture give it a very soothing, uncomplicated vibe.",
  },
  {
    text: "Highly recommended for their focus on quality. Their coffee and Darjeeling tea are a must-try for any caffeine lover.",
  },
  {
    text: "A great budget-friendly spot in Bormotoria. The hygiene is top-notch and the staff is incredibly friendly.",
  },
];
