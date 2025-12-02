import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import { fruits } from '../data/staticData';

type RootStackParamList = {
  Home: undefined;
  FruitList: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'FruitList'>;

const FruitList = () => {
  const navigation = useNavigation<NavigationProp>();

  const renderItem = ({item}: {item: typeof fruits[0] }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image}/>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>${item.price}</Text>
    </View>
);

  return (
    <View style={{flex: 1}}>
     <View style={styles.header}>
             <TouchableOpacity onPress={() => navigation.goBack()}>
               <Icon name="arrow-back" size={24} style= {styles.backButton} />
             </TouchableOpacity>
             <Text style={styles.backText}>Fruits</Text>
           </View>

      <FlatList
        data={fruits}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.container}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20 },
  backButton: {
    padding: 10,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    marginBottom: 10,
  },
  backText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333',
    right:150,
  },
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    padding: 10,
    elevation: 3,
  },
  image: { width: 80, height: 80, marginBottom: 10 },
  name: { fontSize: 16, fontWeight: 'bold' },
  price: { fontSize: 14, color: '#555' },
});

export default FruitList;