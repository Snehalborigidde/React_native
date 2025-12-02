import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { Product } from '../types/Product';
import Icon from 'react-native-vector-icons/Ionicons';

type RootStackParamList = {
  Login: undefined;
  CreateAccount: undefined;
  Home: undefined;
  ProductDetail: { product: Product };
};

type ProductDetailRouteProp = RouteProp<RootStackParamList, 'ProductDetail'>;

const ProductDetailScreen: React.FC = () => {
  const route = useRoute<ProductDetailRouteProp>();
  const navigation = useNavigation();
  const { name, price, image, description, calories, rating, reviews } = route.params.product;
 
  
const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const totalPrice = (price || 0) * quantity;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
         
          <Icon name="arrow-back" size={24} style= {styles.backButton} />
        </TouchableOpacity>
       
        

<View style={styles.quantityContainer}>
  <TouchableOpacity onPress={decreaseQuantity} style={styles.qtyButton}>
    <Text style={styles.qtyText}>-</Text>
  </TouchableOpacity>

  <Text style={styles.qtyValue}>{quantity} LB</Text>

  <TouchableOpacity onPress={increaseQuantity} style={styles.qtyButton}>
    <Text style={styles.qtyText}>+</Text>
  </TouchableOpacity>
</View>


      </View>

      {/* Product Image */}
      <Image source={ image } style={styles.productImage} />

      {/* Details */}
      <View style={styles.detailsContainer}>
        <View style={styles.titleRow}>
          <Text style={styles.productName}>{name}</Text>
          <Text style={styles.productPrice}>${price.toFixed(2)}</Text>
        </View>

        {/* Info Row */}
        <View style={styles.infoRow}>
          <Text style={styles.info}>{calories || '100 Calories'}</Text>
          <Icon name= 'star' size={18} color="#FFD700" style={{ left:53 }}/>
          <Text style={styles.info}> {rating || 4.8}</Text>
          <Text style={styles.info}>{reviews || 203} Reviews</Text>
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          {description ||
            'Fresh and healthy product. Perfect for your meals and snacks. Packed with nutrients and flavor.'}
        </Text>
      </View>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <Text style={styles.totalPrice}>${totalPrice.toFixed(2)}</Text>
        <TouchableOpacity style={styles.addButton}>
          <View style={{flexDirection:'row', alignItems:'center',}}>
            <Icon name="cart-outline" size={24} color="#f8f5f5ff" />
          <Text style={styles.addButtonText}>Add to Cart</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};





const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20 },
  backButton: { width: 36, height:36, alignItems: 'center',justifyContent: 'center', fontWeight: 'bold', color: '#fff' ,backgroundColor: '#2F2E41', padding: 6, borderRadius: 8},
  weight: { fontSize: 16, fontWeight: 'bold', color: '#fff' ,backgroundColor: '#2F2E41', padding: 8, borderRadius: 8 },
  productImage: { width: '100%', height: 250, resizeMode: 'contain' },
  detailsContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    padding: 20,
  },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  productName: { fontSize: 22, fontWeight: 'bold' , marginTop: 20},
  productPrice: { fontSize: 20, fontWeight: 'bold', color: '#333',marginTop: 20 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 15 },
  info: { fontSize: 14, color: '#666' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 20 },
  description: { fontSize: 14, color: '#666', marginTop: 20 },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 7,
    borderRadius: 8,
    borderColor: '#2F2E41',
    backgroundColor: '#2F2E41' ,
  marginHorizontal: 15 ,
  marginTop: 10,
},

quantityContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#100f0fff',
  borderRadius: 8,
},
qtyButton: {
  width: 40,
  height: 40,
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
},
qtyText: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
qtyValue: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 5, color: '#fff' },

  totalPrice: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginTop: 10, left:15, bottom:5 },
  addButton: { backgroundColor: '#1E1E2C', paddingVertical: 11, paddingHorizontal: 20, borderRadius: 8, marginTop: 10, bottom:5 , right:15 },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginLeft:10 },
});

export default ProductDetailScreen;
