import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useTheme } from '../../hooks/useTheme';

import GlobalFeedScreen from './HomeTabs/GlobalFeedScreen';
import FollowingFeedScreen from './HomeTabs/FollowingFeedScreen';

const TopTab = createMaterialTopTabNavigator();

const HomeScreen = () => {
  const colors = useTheme();

  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: colors.background,
        },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.placeholder,
        tabBarIndicatorStyle: {
          backgroundColor: colors.primary,
          height: 2,
        },
        tabBarLabelStyle: {
          fontSize: 15,
          fontWeight: 'bold',
          textTransform: 'none',
        },
      }}
    >
      <TopTab.Screen
        name="Keşfet"
        component={GlobalFeedScreen}
      />
      <TopTab.Screen
        name="Takip Edilenler"
        component={FollowingFeedScreen}
      />
    </TopTab.Navigator>
  );
};

export default HomeScreen;