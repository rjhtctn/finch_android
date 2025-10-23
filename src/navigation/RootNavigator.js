import { useAuth } from '../contexts/AuthContext';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { useTheme } from '../hooks/useTheme';

const RootNavigator = () => {
  const colors = useTheme(); 
  const styles = getStyles(colors); 
  
  const { token, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        {}
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  
  if (token) {
    return <AppNavigator />;
  }


  return <AuthNavigator />;
};

const getStyles = (colors) => StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});

export default RootNavigator;