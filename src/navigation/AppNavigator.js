import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../hooks/useTheme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import HomeStackNavigator from './HomeStackNavigator';
import SearchScreen from '../screens/App/SearchScreen';
import NotificationsScreen from '../screens/App/NotificationsScreen';
import ProfileScreen from '../screens/App/ProfileScreen';

import NewFinchScreen from '../screens/App/NewFinchScreen';

const Tab = createBottomTabNavigator();
const AppStack = createNativeStackNavigator();

const AddFinchButton = () => {
  const navigation = useNavigation();
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const styles = getFabStyles(colors, insets);

  return (
    <TouchableOpacity
      style={styles.fab}
      onPress={() => navigation.navigate('YeniFinch')}
    >
      <Ionicons name="add" size={30} color={colors.primaryText} />
    </TouchableOpacity>
  );
};

const MainAppTabs = () => {
  const colors = useTheme();

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.placeholder,
          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
          },
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTitleStyle: {
            color: colors.text,
          },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'AnaSayfaStack') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Arama') {
              iconName = focused ? 'search' : 'search-outline';
            } else if (route.name === 'Bildirimler') {
              iconName = focused ? 'notifications' : 'notifications-outline';
            } else if (route.name === 'Profil') {
              iconName = focused ? 'person' : 'person-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="AnaSayfaStack"
          component={HomeStackNavigator}
          options={{ title: 'Ana Sayfa', headerShown: false }}
        />
        <Tab.Screen
          name="Arama"
          component={SearchScreen}
          options={{ title: 'Arama' }}
        />
        <Tab.Screen
          name="Bildirimler"
          component={NotificationsScreen}
          options={{ title: 'Bildirimler' }}
        />
        <Tab.Screen
          name="Profil"
          component={ProfileScreen}
          options={{ title: 'Profil' }}
        />
      </Tab.Navigator>
      <AddFinchButton />
    </View>
  );
};

const AppNavigator = () => {
  return (
    <AppStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <AppStack.Screen
        name="MainApp"
        component={MainAppTabs}
      />
      <AppStack.Screen
        name="YeniFinch"
        component={NewFinchScreen}
        options={{
          presentation: 'modal',
        }}
      />
    </AppStack.Navigator>
  );
};

const getFabStyles = (colors, insets) => StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 60 + insets.bottom + 10,
    right: 20,
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center', alignItems: 'center',
    elevation: 8, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4,
  },
});

export default AppNavigator;