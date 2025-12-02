
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageSourcePropType,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'; // ✅ Firebase signup
import { auth } from '../firebaseConfig'; //  Firebase config

import { useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice'; //  Redux slice
import Icon from 'react-native-vector-icons/FontAwesome';

//  Define navigation types
type RootStackParamList = {
  CreateAccount: undefined;
  Login: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CreateAccount'>;

const CreateAccountScreen: React.FC = () => {
  const [checked, setChecked] = useState<boolean>(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch();
  
const handleCreateAccount = async () => {
  if (!email || !password || !fullName) {
    Alert.alert('Error', 'Please fill all fields');
    return;
  }

  try {
    // Create user with email & password
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    //Update Firebase user profile with displayName
    await updateProfile(user, { displayName: fullName });

    
// Dispatch to Redux
    dispatch(setUser({
      uid: user.uid,
      email: user.email,
      displayName: fullName,
    }));

    Alert.alert('Success', `Account created for ${fullName}`);
    navigation.navigate('Login');
  } catch (error: any) {
    Alert.alert('Signup Failed', error.message);
  }
};


  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Basket</Text>
      <Text style={styles.subtitle}>Create an Account</Text>
      <Text style={styles.info}>Please type your information</Text>

      {/* Full Name */}
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />

      {/* Email */}
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      {/* Password */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Phone Input */}
      <View style={styles.phoneContainer}>
        <Image
          source={{ uri: 'https://flagcdn.com/w40/in.png' } as ImageSourcePropType}
          style={styles.flag}
        />
        <Text style={styles.countryCode}>+91</Text>
        <TextInput
          style={styles.phoneInput}
          placeholder="000-000-0000"
          keyboardType="phone-pad"
        />
      </View>

      {/* Checkbox */}
<TouchableOpacity
      style={styles.checkboxContainer}
      onPress={() => setChecked(!checked)}
    >
      <View style={[styles.checkbox, checked && styles.checked]}>
        {checked && <Icon name="check" size={14} color="#000" />}
      </View>
      <Text style={styles.checkboxText}>
        By joining I agree to receive emails from Geeta.
      </Text>
    </TouchableOpacity>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={handleCreateAccount}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      {/* Footer with clickable Sign In */}
      <Text style={styles.footer}>
        Already have an account?{' '}
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.signIn}>Sign In</Text>
        </TouchableOpacity>
      </Text>
    </View>
  );
};

export default CreateAccountScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDECEC',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  info: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  flag: {
    width: 24,
    height: 16,
    marginRight: 8,
  },
  countryCode: {
    marginRight: 8,
    fontSize: 16,
  },
  phoneInput: {
    flex: 1,
  },
checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#333',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', // White box initially
  },
  checked: {
    backgroundColor: '#fff', // Keep white background even when checked
  },
  checkboxText: {
    fontSize: 14,
    color: '#555',
    flex: 1,
  },
  button: {
    backgroundColor: '#333',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    fontSize: 14,
    color: '#555',
  },
  signIn: {
    color: '#000',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    bottom:-4
  },
});