import { useState } from 'react';
import {
    View, Text, StyleSheet, TextInput, TouchableOpacity,
    Image, ScrollView, ActivityIndicator, Alert,
    KeyboardAvoidingView, Platform
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useTheme } from '../../hooks/useTheme';
import { createFinch, replyToFinch } from '../../api/finchApi';
import * as ImagePicker from 'expo-image-picker';
import Ionicons from '@expo/vector-icons/Ionicons';
import FinchItem from '../../components/FinchItem';
import { SafeAreaView } from 'react-native-safe-area-context';

const NewFinchScreen = () => {
    const colors = useTheme();
    const styles = getStyles(colors);
    const navigation = useNavigation();
    const route = useRoute();

    const finchToReplyTo = route.params?.replyToFinch;
    const isReply = !!finchToReplyTo;

    const [content, setContent] = useState('');
    const [images, setImages] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const myProfileImageUrl = 'https://via.placeholder.com/50';

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('İzin Gerekli', 'Resim seçebilmek için galeri izni vermelisiniz.');
          return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.mediaType.Images,
          allowsMultipleSelection: true,
          quality: 0.8,
        });

        if (!result.canceled) {
          setImages(result.assets.map(asset => ({
            uri: asset.uri,
            type: asset.mimeType || 'image/jpeg',
            name: asset.fileName || `photo_${Date.now()}.jpg`
          })));
        }
    };

    const handleSubmit = async () => {
         if (content.trim().length === 0 && images.length === 0) {
             Alert.alert("Hata", "Boş finch gönderilemez.");
             return;
         }
         setIsSubmitting(true);
         try {
             if (isReply) {
                 if (images.length > 0) {
                     Alert.alert("Hata", "Yanıtlar şimdilik resim içeremez. Lütfen backend'i güncelleyin.");
                     setIsSubmitting(false);
                     return;
                 }
                 await replyToFinch(finchToReplyTo.id, content);
             } else {
                 await createFinch(content, images);
             }
             navigation.goBack();
         } catch (error) {
             console.error("Finch gönderme hatası:", error);
             Alert.alert("Hata", "Finch gönderilemedi.");
             setIsSubmitting(false);
         }
    };

    return (
        <SafeAreaView style={styles.safeAreaContainer} edges={['top', 'bottom']}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                style={styles.keyboardAvoidingContainer}
            >
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="close" size={30} color={colors.text} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
                        onPress={handleSubmit}
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? <ActivityIndicator size="small" color={colors.primaryText} />
                            : <Text style={styles.submitButtonText}>Gönder</Text>
                        }
                    </TouchableOpacity>
                </View>

                <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled">
                    {isReply && finchToReplyTo && (
                        <View style={styles.replyContainer}>
                            <FinchItem item={finchToReplyTo} showThreadLine={true} />
                        </View>
                    )}

                    <View style={styles.formContainer}>
                        <Image
                            style={styles.profileImage}
                            source={{ uri: myProfileImageUrl }}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder={isReply ? "Yanıtını ekle..." : "Neler oluyor?"}
                            placeholderTextColor={colors.placeholder}
                            value={content}
                            onChangeText={setContent}
                            multiline
                            autoFocus
                        />
                    </View>

                    {images.length > 0 && (
                        <View style={styles.imagesContainer}>
                            {images.map(img => (
                                <Image key={img.uri} source={{ uri: img.uri }} style={styles.selectedImage} />
                            ))}
                        </View>
                    )}
                </ScrollView>

                <View style={styles.toolbar}>
                    <TouchableOpacity onPress={pickImage}>
                        <Ionicons name="image-outline" size={28} color={colors.primary} />
                    </TouchableOpacity>
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const getStyles = (colors) => StyleSheet.create({
    safeAreaContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },
    keyboardAvoidingContainer: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    submitButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
    },
    submitButtonDisabled: { backgroundColor: colors.placeholder },
    submitButtonText: {
        color: colors.primaryText,
        fontWeight: 'bold',
        fontSize: 16,
    },
    scroll: {
        flex: 1,
    },
    replyContainer: {
        opacity: 0.7,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    formContainer: {
        flexDirection: 'row',
        padding: 15,
    },
    profileImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 18,
        color: colors.text,
        paddingTop: 0,
        minHeight: 50,
        maxHeight: 200,
        textAlignVertical: 'top',
    },
    imagesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 15,
        paddingLeft: 75,
        marginBottom: 10,
    },
    selectedImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 10,
        marginBottom: 10,
    },
    toolbar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
});

export default NewFinchScreen;