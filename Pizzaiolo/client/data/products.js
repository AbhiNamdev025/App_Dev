export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any; // Using string for URL or require for local, but for now url string
  rating: number;
  calories: number;
  isVeg: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Margherita Supreme",
    description:
      "Classic delight with 100% real mozzarella cheese, fresh tomato slices, and basil.",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    calories: 250,
    isVeg: true,
  },
  {
    id: "2",
    name: "Pepperoni Feast",
    description:
      "American classic! Spicy pepperoni, extra cheese on our signature sauce.",
    price: 15.99,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    calories: 320,
    isVeg: false,
  },
  {
    id: "3",
    name: "Veggie Paradise",
    description:
      "Loaded with crisp capsicum, onions, corn, mushrooms, and black olives.",
    price: 14.49,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.3,
    calories: 280,
    isVeg: true,
  },
  {
    id: "4",
    name: "Chicken BBQ",
    description: "Grilled chicken, BBQ sauce, onions, and extra cheese.",
    price: 16.99,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    calories: 350,
    isVeg: false,
  },
  {
    id: "5",
    name: "Truffle Mushroom",
    description: "Exotic mushrooms with truffle oil and parmesan cheese.",
    price: 18.99,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    calories: 300,
    isVeg: true,
  },
];

export const BANNERS = [
  {
    id: "1",
    title: "50% OFF",
    subtitle: "On your first order",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    title: "Free Delivery",
    subtitle: "On orders above $30",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  },
];
