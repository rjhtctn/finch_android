import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/App/HomeScreen';
// Gelecekte buraya BottomTabNavigator da kurabiliriz

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'Finch' }} // Ana sayfa başlığı
      />
      {/* Buraya 'Profile', 'PostDetail' gibi ekranlar eklenecek */}
    </Stack.Navigator>
  );
};

export default AppNavigator;