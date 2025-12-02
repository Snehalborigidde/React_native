// types/Product.ts
import {ImageSourcePropType} from 'react-native';



export interface Product {
  id: string;
  name: string;
  price: number;
  image: ImageSourcePropType;
  description: string;
  weight?: string;
  calories?: string;
  rating?: number;
  reviews?: number;
}