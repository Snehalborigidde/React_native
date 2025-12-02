import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;


const slides = [
  {
    id: '1',
    title: 'Amazing Deals & Offers',
    description: 'Find deals that are cheaper than local supermarket, great discount, and cash backs.',
    image: require('../assets/images/cuate.png'), 
    button: 'Next',
  },
  {
    id: '2',
    title: 'Everyday Fresh & Healthy',
    description: 'Quickly search and select a wide range of products from everyday fresh and healthy grocery.',
    image: require('../assets/images/bro.png'), 
    button: 'Next',
  },
  {
    id: '3',
    title: 'Deliver at Your Door',
    description: 'Safe and fast delivery for your valuable groceries at your door without any hustle.',
    image: require('../assets/images/amico.png'), 
    button: 'Let’s Get Started',
  },
];

const OnboardingScreen: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const navigation = useNavigation<NavigationProp>();

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate('Login'); // Navigate to Login after last slide
    }
  };

  const handleSkip = () => {
    navigation.navigate('Login');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerView}>
                      <Image source={require('../assets/images/la_carrot_1.png')} style={{bottom:50, right:10,}} />
        <Text style={styles.header}>Basket</Text></View>
      <View style={styles.smallImageView}>
              <Image source={require('../assets/images/Group 6904.png')} style={styles.smallImage1}/>
              <Image source={require('../assets/images/la_carrot.png')} style={styles.smallImage}/>
               <Image source={require('../assets/images/Group 6905.png')} style={styles.smallImage2}/>
      </View>
      {/* <View style= {{bottom:30, top:95, right: 165, }}> <Image source={require('../assets/images/watermelon.png')} /></View> */}
      <FlatList style={{ bottom:20,}}
        data={slides}
         horizontal
         pagingEnabled
         showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.image} resizeMode="contain" />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        ref={flatListRef}
      />

      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index && styles.activeDot]}
          />
        ))}
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>{slides[currentIndex].button}</Text>
      </TouchableOpacity>

      {/* Skip */}
      <TouchableOpacity onPress={handleSkip}>
        <Text style={styles.skip}>Skip</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 20,

  },
  header: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 100,
    marginTop:20,
    justifyContent: 'center',
    alignItems: 'center',
    right:85,
    
  },
  headerView:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
     marginBottom: -50,
    
  },
  slide: {
    width: width,
    alignItems: 'center',
    bottom:20,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  image: {
    width: '100%',
    height: '70%',
   marginBottom: 10,
  },
  smallImageView:{
 flexDirection:'row',
 justifyContent: 'space-evenly',
 alignItems: 'center'
  },
  smallImage1:{
    right:55,
    bottom: 55,
    marginTop: 10,
  },
  smallImage:{
    bottom:30,
    width: 70,
    height: 60,
    marginTop: 10,
  },
  smallImage2:{
    left:55,
    bottom: 55,
    marginTop: 10,
  },
  smallImage4:{
    width: 70,
    marginBottom: -50,
    right: 170,
    top: 80,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#8f8f8fff',
    textAlign: 'center',
    paddingHorizontal: 80,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginVertical: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#000',
  },
  button: {
    width: '70%',
    height: 50,
    backgroundColor: '#1E1E2C',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  skip: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
});