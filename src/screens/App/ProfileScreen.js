import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../contexts/AuthContext'; 

const ProfileScreen = () => {
  const colors = useTheme();
  const styles = getStyles(colors);
  const { logout } = useAuth(); 

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil</Text>
    </View>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
});

export default ProfileScreen;