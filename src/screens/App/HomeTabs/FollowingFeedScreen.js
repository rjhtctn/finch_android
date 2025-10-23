import { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { useTheme } from '../../../hooks/useTheme';
import { getFollowingFeed } from '../../../api/feedApi';
import FinchItem from '../../../components/FinchItem'; 
import { useIsFocused } from '@react-navigation/native'; 

const FollowingFeedScreen = () => {
  const colors = useTheme();
  const styles = getStyles(colors);
  const isFocused = useIsFocused(); 
  const [feed, setFeed] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadFeed = async () => {
    try {
      setError(null);
      const data = await getFollowingFeed();
      setFeed(data);
    } catch (err) {
      console.error("Takip feed'i alınamadı:", err);
      setError("Akış yüklenemedi. Lütfen daha sonra tekrar deneyin.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      setIsLoading(true); 
      loadFeed();
    }
  }, [isFocused]);

  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    loadFeed();
  }, []);
  
  if (isLoading && !isRefreshing) { 
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (feed.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.infoText}>Henüz takip ettiğin kimse yok</Text>
        <Text style={styles.infoText}>veya kimse bir şey paylaşmamış.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={feed}
      renderItem={({ item }) => <FinchItem item={item} />}
      keyExtractor={(item) => item.id.toString()}
      style={styles.container}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          tintColor={colors.primary} 
          colors={[colors.primary]} 
        />
      }
    />
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoText: {
    color: colors.placeholder,
    textAlign: 'center',
    fontSize: 16
  },
  errorText: {
    color: colors.error,
    fontSize: 16,
    textAlign: 'center',
    padding: 20,
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
  },
});

export default FollowingFeedScreen;