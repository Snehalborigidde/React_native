/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, TextInput, Alert} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { categories, products, banner } from '../data/staticData';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Product } from '../types/Product';
import Icon from 'react-native-vector-icons/Ionicons';
//import { auth } from '../firebaseConfig'; // using firebase auth import for fetching username

type RootStackParamList = {
  Home: undefined;
  ProductDetail: { product: Product };
  FruitList: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const displayName = useSelector((state: RootState) => state.user.displayName); //using redux state management
  //const user = auth.currentUser; //using firebase auth to get current user info
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <View style={styles.container}>
    <ScrollView >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome Back,</Text>
           {/* <Text style={styles.username}>{user?.displayName || 'User'}!</Text>  //firebase auth usage*/}
          <Text style={styles.username}>{displayName?.toUpperCase() || 'User'}</Text> 
        </View>
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
          style={styles.profileImage}
        />
      </View>

 {/* Search Bar */}
<View style={styles.searchBar}>
  <Icon name="search" size={20} color="#0b0b0bff" style={{ marginRight: 8 }} />
  <TextInput
    placeholder="What are you looking for?"
    style={styles.searchInput}
    placeholderTextColor="#888888ff"
  />
  <Icon name="options-outline" size={20} color="#100f0fff" style={{ marginLeft: 8 }} />
</View>


      {/* Categories */}
      <View style={styles.categories}>
        {categories.map((cat) => (
          <TouchableOpacity key={cat} style={styles.categoryButton} 
onPress={() => {
            if (cat === 'Fruits') {
              navigation.navigate('FruitList'); // Navigate to FruitList
            } else {
              Alert.alert('Coming Soon', `${cat} category is not ready yet`);
            }
          }}
>
            <Text style={styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Deals Banner */}
      <View style={styles.banner}>
        <Image source={banner.image} style={styles.bannerImage} />
      </View>
      

      {/* Exclusive Offers */}
     <View style={styles.offerView}> <Text style={styles.sectionTitle}>Exclusive Offer</Text>
     <Text>See all</Text>
     </View>
      <View style={styles.products}>
        {products.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.productCard}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
          >
            <TouchableOpacity onPress={() => Alert.alert}>
                     
                      <Icon name="add" size={22} style= {styles.addButton} />
                    </TouchableOpacity>
            <Image source={item.image} style={styles.productImage} />
            <Text style={styles.productName}>{item.name}</Text>
            <View style={styles.productNameView}>
              <View style={styles.productNameView2}><Text style={{color: '#fff',bottom:2 }}>  1lb, priceg  </Text></View>
              <Text style={styles.productPrice}>${item.price}</Text></View>
          </TouchableOpacity>
        ))}
      </View>

    </ScrollView>
    {/* <View style={styles.bottomBar}>
        <Icon name="search" size={24} color="#f8f5f5ff" />
        <Icon name="notifications-outline" size={24} color="#f8f5f5ff" />
        <Icon name="cart-outline" size={24} color="#f8f5f5ff" />
        <Icon name="home-outline" size={24} color="#f8f5f5ff" />
      </View> */}
     </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  welcome: { fontSize: 16, color: '#666' },
  username: { fontSize: 16, fontWeight: 'bold' },
  profileImage: { width: 50, height: 50, borderRadius: 25, borderColor: '#121111ff', borderWidth: 1},
  searchBar: {
  backgroundColor: '#F5F5F5',
  paddingHorizontal: 10,
  borderRadius: 8,
  marginBottom: 15,
  height: 40,
  flexDirection: 'row',
  alignItems: 'center',
},
searchInput: {
  fontSize: 15,
  flex: 1, 
},
              
  categories: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  categoryButton: { backgroundColor: '#F5F5F5', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 15 },
  categoryText: { fontSize: 16, color: '#101010ff' },
  banner: {right: 10, borderRadius: 12,  marginBottom: 10 ,width:'100%', height:151, overflow:'hidden',  },
  bannerImage: {  width: '100%', height: '100%' , right:6, bottom:0, top:0,},
  bannerTextContainer: { padding: 10 },
  bannerTitle: { fontSize: 18, fontWeight: 'bold' },
  bannerSubtitle: { fontSize: 14, color: '#666' },
  shopButton: { backgroundColor: '#333', padding: 10, borderRadius: 8, marginTop: 10 },
  shopButtonText: { color: '#fff', fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  offerView:{flexDirection:'row', justifyContent:'space-between', alignItems:'center',  bottom:10},
  products: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 5,},
  productCard: { width: '48%', backgroundColor: '#F5F5F5', borderRadius: 12, padding: 10 , marginBottom: 5,  },
  productImage: { width: '80%', height: 100, borderRadius: 8, marginBottom: 5, alignItems:'center', justifyContent:'center', alignSelf:'center' },
  productName: { fontSize: 14, fontWeight: 'bold', marginBottom: 5 },
  productNameView: {flexDirection:'row', justifyContent:'space-between', alignItems:'center'},
  productNameView2: {backgroundColor: '#363636ff',borderRadius: 10},
  productPrice: { fontSize: 14, color: '#0d0c0cff' },
 addButton: { left:120,width: 30, height:30, alignItems: 'center',justifyContent: 'center', fontWeight: 'bold', color: '#fff' ,backgroundColor: '#100f0fff', padding: 4, borderRadius: 8, marginBottom: 10},  
bottomBar: { position: 'absolute', bottom:5, left: 9, right: 9, height: 70, backgroundColor: '#2F2E41' , flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' , borderRadius: 12},
bottomBarText: { fontSize: 24, color: '#fff'  },
});

