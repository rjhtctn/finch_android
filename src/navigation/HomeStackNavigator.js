import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../hooks/useTheme';

import HomeScreen from '../screens/App/HomeScreen';
import FinchDetailScreen from '../screens/App/FinchDetailScreen';

const Stack = createNativeStackNavigator();

const HomeStackNavigator = () => {
  const colors = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTitleStyle: {
          color: colors.text,
        },
        headerTintColor: colors.text,
      }}
    >
      <Stack.Screen
        name="HomeFeed"
        component={HomeScreen}
        options={{
          title: 'Ana Sayfa'
        }}
      />
      <Stack.Screen
        name="FinchDetail"
        component={FinchDetailScreen}
        options={{ title: 'Finch' }}
      />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;