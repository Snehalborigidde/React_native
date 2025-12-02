import { Product } from '../types/Product';

export const categories: string[] = ['Popular', 'Fruits', 'Veggie', 'Spices'];

export const banner = {
  image: require("../assets/images/banner.png"),
  title: 'Deals',
  subtitle: '50% Off All Items',
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Bell Pepper Red',
    price: 4.99,
    image: require("../assets/images/Pepper.png"),
    description:
      'Fresh and crispy red bell peppers, perfect for salads, stir-fries, and healthy snacks. Packed with vitamins and antioxidants.',
    calories: '100 Calories',
    rating: 4.8,
    reviews: 203,
  },
  {
    id: '2',
    name: 'Organic Ginger',
    price: 6.99,
    image: require("../assets/images/ginger.jpg"),
    description: 'Premium organic ginger with a strong aroma and flavor. Ideal for teas, curries, and boosting immunity naturally.',
    calories: '80 Calories',
    rating: 4.7,
    reviews: 150,
  },
];

 export const fruits = [
  { id: '1', name: 'Apple', price: 120, image: require('../assets/images/apple.jpg') },
  { id: '2', name: 'Banana', price: 40, image: require('../assets/images/banana.jpg') },
  { id: '3', name: 'Orange', price: 80, image: require('../assets/images/orange.jpg') },
  { id: '4', name: 'Mango', price: 150, image: require('../assets/images/mango.jpg') },
  { id: '5', name: 'Grapes', price: 90, image: require('../assets/images/grapes.jpg') },
  { id: '6', name: 'Strawberry', price: 120, image: require('../assets/images/strawberry.jpg')},
];