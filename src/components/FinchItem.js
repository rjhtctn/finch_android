import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { likeFinch, unlikeFinch } from '../api/likeApi';
import { repostFinch } from '../api/refinchApi';
import { toggleBookmark } from '../api/bookmarkApi';

const FinchItem = ({ item, showThreadLine = false }) => {
  const colors = useTheme();
  const styles = getStyles(colors);
  const navigation = useNavigation();

  const [finchData, setFinchData] = useState(item);
  const [isBookmarked, setIsBookmarked] = useState(false); 

  useEffect(() => {
    setFinchData(item);
  }, [item]);

  const handlePress = () => {
    navigation.push('FinchDetail', { finchId: finchData.id });
  };

  const handleLikeToggle = async () => {
    const originalFinchData = finchData;
    const isCurrentlyLiked = finchData.currentUserLiked;
    
    setFinchData({
      ...finchData,
      currentUserLiked: !isCurrentlyLiked,
      likeCount: isCurrentlyLiked ? finchData.likeCount - 1 : finchData.likeCount + 1,
    });

    try {
      if (isCurrentlyLiked) {
        await unlikeFinch(finchData.id);
      } else {
        await likeFinch(finchData.id);
      }
    } catch (error) {
      console.error("Beğenme/geri alma hatası:", error);
      setFinchData(originalFinchData);
      Alert.alert("Hata", "İşlem gerçekleştirilemedi.");
    }
  };

  const handleRepostToggle = async () => {
    try {
      await repostFinch(finchData.id);
      Alert.alert("Başarılı", "Finch yeniden gönderildi!");
    } catch (error) {
      console.error("Repost hatası:", error);
      Alert.alert("Hata", error.message || "Bu finch zaten repost edilmiş olabilir.");
    }
  };

  const handleBookmarkToggle = async () => {
    const originalIsBookmarked = isBookmarked;
    const originalCount = finchData.bookmarkCount; 
    
    const newBookmarkedState = !isBookmarked;
    setIsBookmarked(newBookmarkedState);
    if (typeof finchData.bookmarkCount !== 'undefined') {
        setFinchData({
            ...finchData,
            bookmarkCount: newBookmarkedState ? originalCount + 1 : originalCount - 1
        });
    }


    try {
      await toggleBookmark(finchData.id);
    } catch (error) {
      console.error("Bookmark hatası:", error);
      setIsBookmarked(originalIsBookmarked);
      if (typeof finchData.bookmarkCount !== 'undefined') {
        setFinchData({ ...finchData, bookmarkCount: originalCount });
      }
      Alert.alert("Hata", "İşlem başarısız.");
    }
  };
  
  const handleReplyPress = () => {
    navigation.navigate('YeniFinch', {
      replyToFinch: item 
    });
  };

  const renderImages = () => {
    if (!finchData.images || finchData.images.length === 0) {
      return null;
    }
    return (
      <Image
        source={{ uri: finchData.images[0].imageUrl }}
        style={styles.finchImage}
      />
    );
  };

  if (!finchData || !finchData.author) return null;

  return (
    <TouchableOpacity onPress={handlePress} style={styles.container}>
      <View style={styles.finchContainer}>
        <View style={styles.leftColumn}>
          {showThreadLine && <View style={styles.threadLine} />}
          <Image
            style={styles.profileImage}
            source={{ uri: finchData.author.profileImageUrl || 'https://via.placeholder.com/50' }}
          />
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{finchData.author.firstName || finchData.author.username}</Text>
            <Text style={styles.authorUsername}>@{finchData.author.username}</Text>
          </View>

          {finchData.content && (
            <Text style={styles.finchContent}>{finchData.content}</Text>
          )}

          {renderImages()}
          
          <View style={styles.actionsContainer}>
            <TouchableOpacity onPress={handleReplyPress} style={styles.actionButton}>
              <Ionicons name="chatbubble-outline" size={20} color={colors.placeholder} />
              <Text style={styles.actionText}>{finchData.replyCount}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleRepostToggle} style={styles.actionButton}>
              <Ionicons name="repeat-outline" size={20} color={colors.placeholder} />
              <Text style={styles.actionText}>{finchData.repostCount}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleLikeToggle} style={styles.actionButton}>
              <Ionicons 
                name={finchData.currentUserLiked ? 'heart' : 'heart-outline'} 
                size={20} 
                color={finchData.currentUserLiked ? '#E0245E' : colors.placeholder} 
              />
              <Text style={[styles.actionText, finchData.currentUserLiked && { color: '#E0245E' }]}>
                {finchData.likeCount}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleBookmarkToggle} style={styles.actionButton}>
              <Ionicons 
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'} 
                size={20} 
                color={isBookmarked ? '#1DA1F2' : colors.placeholder} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: { backgroundColor: colors.background },
  finchContainer: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 10 },
  leftColumn: {
    width: 50,
    marginRight: 10,
    alignItems: 'center',
    position: 'relative', 
  },
  threadLine: {
    width: 2, 
    backgroundColor: colors.border,
    position: 'absolute',
    top: 55,    
    bottom: -10,  
    left: 24,    
  },
  profileImage: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.border },
  contentContainer: { flex: 1 },
  authorInfo: { flexDirection: 'row', alignItems: 'baseline' },
  authorName: { color: colors.text, fontSize: 16, fontWeight: 'bold' },
  authorUsername: { color: colors.placeholder, fontSize: 15, marginLeft: 5 },
  finchContent: { color: colors.text, fontSize: 16, lineHeight: 22, marginTop: 4 },
  finchImage: { 
    width: '100%',
    height: 200, 
    borderRadius: 12,
    marginTop: 10,
    backgroundColor: colors.border,
  },
  actionsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingRight: 20 },
  actionButton: { flexDirection: 'row', alignItems: 'center' },
  actionText: { color: colors.placeholder, fontSize: 14, marginLeft: 5 },
});

export default FinchItem;