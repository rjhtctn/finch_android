import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native'; 
import { AuthProvider } from './src/contexts/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useColorScheme } from 'react-native'; 

import { lightTheme as appLightTheme, darkTheme as appDarkTheme } from './src/constants/themes'; 

export default function App() {
  const scheme = useColorScheme(); 

  const navigationTheme = scheme === 'dark' 
    ? {
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors, 
          background: appDarkTheme.background, 
          card: appDarkTheme.background, 
          text: appDarkTheme.text, 
          primary: appDarkTheme.primary, 
          border: appDarkTheme.border, 
        },
      }
    : {
        ...DefaultTheme, 
        colors: {
          ...DefaultTheme.colors,
          background: appLightTheme.background,
          card: appLightTheme.background,
          text: appLightTheme.text,
          primary: appLightTheme.primary,
          border: appLightTheme.border,
        },
      };

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer theme={navigationTheme}> 
          <RootNavigator />
        </NavigationContainer>
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} /> 
      </AuthProvider>
    </SafeAreaProvider>
  );
}