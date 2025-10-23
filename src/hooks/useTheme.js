import { useColorScheme } from 'react-native';
import { lightTheme, darkTheme } from '../constants/themes';

export const useTheme = () => {
  const scheme = useColorScheme();

  const colors = scheme === 'dark' ? darkTheme : lightTheme;
  
  return colors;
};