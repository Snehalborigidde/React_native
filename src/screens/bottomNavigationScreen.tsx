import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const CustomBottomBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  return (
    <View style={styles.bottomBar}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const iconName =
          route.name === 'Home'
            ? 'home-outline'
            : route.name === 'Search'
              ? 'search'
              : route.name === 'Cart'
                ? 'cart-outline'
                : 'notifications-outline';

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tabButton}
          >

            <View style={[styles.iconContainer, isFocused && styles.iconFocused]}>
              <Icon name={iconName} size={24} color={isFocused ? '#fff' : '#f8f5f5ff'} />
            </View>

            <Text style={[styles.label, { color: isFocused ? '#fff' : '#f8f5f5ff' }]}>
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CustomBottomBar;

const styles = StyleSheet.create({
  bottomBar: {
    position: 'absolute',
    bottom: 5,
    left: 9,
    right: 9,
    height: 70,
    backgroundColor: '#2F2E41',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderRadius: 12,
  },
  tabButton: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    marginTop: 4,
  },

  iconContainer: {
    padding: 8,
    borderRadius: 10, // Makes it circular
  },
  iconFocused: {
    backgroundColor: '#000', // Black background for selected icon
  },

});