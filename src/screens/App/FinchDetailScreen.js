import { useState, useEffect, useCallback } from 'react';
import { 
  View, Text, StyleSheet, FlatList, ActivityIndicator, 
  TextInput, KeyboardAvoidingView, Platform, TouchableOpacity, Alert
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '../../hooks/useTheme';
import { getFinchById, replyToFinch } from '../../api/finchApi'; 
import FinchItem from '../../components/FinchItem';

const FinchDetailScreen = () => {
  const colors = useTheme();
  const styles = getStyles(colors);
  const route = useRoute();
  const { finchId } = route.params;

  const [ancestors, setAncestors] = useState([]);
  const [mainFinch, setMainFinch] = useState(null);
  const [replies, setReplies] = useState([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [replyText, setReplyText] = useState('');
  const [isReplying, setIsReplying] = useState(false); 

  const loadConversation = useCallback(async (id) => {
    try {
      setIsLoading(true);
      setAncestors([]); setMainFinch(null); setReplies([]); setError(null);

      const main = await getFinchById(id, 2); 
      setMainFinch(main);
      setReplies(main.replies || []);

      let fetchedAncestors = [];
      let currentParentId = main.parentId;
      while (currentParentId) {
        const parent = await getFinchById(currentParentId, 0); 
        fetchedAncestors.unshift(parent);
        currentParentId = parent.parentId;
      }
      setAncestors(fetchedAncestors);

    } catch (err) {
      console.error("Konuşma dizisi yüklenemedi:", err);
      setError("Bu finch yüklenemedi.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (finchId) {
      loadConversation(finchId);
    }
  }, [finchId, loadConversation]);

  const handleSendReply = async () => {
    if (replyText.trim().length === 0 || isReplying || !mainFinch) {
      return; 
    }

    setIsReplying(true);
    try {
      const newReply = await replyToFinch(mainFinch.id, replyText);
      
      setReplyText(''); 
      
      setReplies([newReply, ...replies]);
      
      setMainFinch(prev => ({
          ...prev,
          replyCount: prev.replyCount + 1
      }));
      
    } catch (error) {
      console.error("Yanıt gönderilemedi:", error);
      Alert.alert("Hata", "Yanıt gönderilemedi.");
    } finally {
      setIsReplying(false);
    }
  };

  if (isLoading) {
    return <ActivityIndicator style={styles.center} size="large" color={colors.primary} />;
  }
  if (error || !mainFinch) {
    return <Text style={styles.errorText}>{error || "Finch bulunamadı."}</Text>;
  }

  const fullThread = [...ancestors, mainFinch, ...replies];

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
      keyboardVerticalOffset={90}
    >
      <FlatList
        data={fullThread}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          const showLine = index > 0; 
          return (
            <FinchItem 
              item={item} 
              showThreadLine={showLine} 
            />
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      <View style={styles.replyInputContainer}>
        <TextInput
          style={styles.replyInput}
          placeholder={`${mainFinch.author.username} kullanıcısına yanıt ver...`}
          placeholderTextColor={colors.placeholder}
          value={replyText}
          onChangeText={setReplyText}
          multiline
        />
        <TouchableOpacity 
          style={[styles.replyButton, isReplying && styles.replyButtonDisabled]} 
          onPress={handleSendReply}
          disabled={isReplying}
        >
          {isReplying ? (
            <ActivityIndicator size="small" color={colors.background} />
          ) : (
            <Text style={styles.replyButtonText}>Gönder</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
    backgroundColor: colors.background,
  },
  errorText: {
    color: colors.error,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 50,
  },
  separator: { 
    height: 1,
    backgroundColor: colors.border,
  },
  replyInputContainer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'center',
  },
  replyInput: {
    flex: 1,
    minHeight: 45,
    maxHeight: 120,
    borderRadius: 22.5,
    backgroundColor: colors.border,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
  },
  replyButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.primary,
    marginLeft: 10,
  },
  replyButtonDisabled: {
    backgroundColor: colors.placeholder,
  },
  replyButtonText: {
    color: colors.primaryText,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default FinchDetailScreen;