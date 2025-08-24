import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  Platform,
} from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { Camera, Image as ImageIcon, Type, Video, X } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { dataService } from '@/services/dataService';
import { router } from 'expo-router';
import SuccessPopup from '@/components/common/SuccessPopup';

export default function AddPostScreen() {
  const { colors, fontSize } = useTheme();
  const { user } = useAuth();
  const [postType, setPostType] = useState<'post' | 'story'>('post');
  const [content, setContent] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const requestPermissions = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant camera roll permissions to add images.');
        return false;
      }
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedMedia(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please grant camera permissions to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedMedia(result.assets[0].uri);
    }
  };

  const handlePost = async () => {
    if (!content.trim() && !selectedMedia) {
      Alert.alert('Empty Post', 'Please add some content or media to your post.');
      return;
    }

    setIsLoading(true);
    
    try {
      if (postType === 'post') {
        await dataService.addPost({
          userId: user?.id || '1',
          userName: user?.name || 'User',
          userImage: user?.profileImage || '',
          content: content.trim(),
          media: selectedMedia || undefined,
          type: 'post',
        });
      } else {
        if (!selectedMedia) {
          Alert.alert('Media Required', 'Stories must include a photo or video.');
          setIsLoading(false);
          return;
        }
        
        await dataService.addStory({
          userId: user?.id || '1',
          userName: user?.name || 'User',
          userImage: user?.profileImage || '',
          media: selectedMedia,
        });
      }
      
      // Show success popup
      setSuccessMessage(`Your ${postType} has been shared!`);
      setShowSuccessPopup(true);
      
      // Clear form and navigate back
      setTimeout(() => {
        setContent('');
        setSelectedMedia(null);
        router.replace('/(tabs)');
      }, 1000);
      
    } catch (error) {
      console.error('Error posting:', error);
      Alert.alert('Error', 'Failed to share your post. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const removeMedia = () => {
    setSelectedMedia(null);
  };

  const styles = createStyles(colors, fontSize);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create {postType === 'post' ? 'Post' : 'Story'}</Text>
        <TouchableOpacity 
          style={[styles.postButton, (!content.trim() && !selectedMedia) && styles.postButtonDisabled]}
          onPress={handlePost}
          disabled={isLoading || (!content.trim() && !selectedMedia)}
        >
          <Text style={styles.postButtonText}>
            {isLoading ? 'Sharing...' : 'Share'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[styles.typeButton, postType === 'post' && styles.typeButtonActive]}
          onPress={() => setPostType('post')}
        >
          <Type size={20} color={postType === 'post' ? colors.primary : colors.textSecondary} />
          <Text style={[
            styles.typeButtonText,
            postType === 'post' && styles.typeButtonTextActive
          ]}>
            Post
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeButton, postType === 'story' && styles.typeButtonActive]}
          onPress={() => setPostType('story')}
        >
          <Video size={20} color={postType === 'story' ? colors.primary : colors.textSecondary} />
          <Text style={[
            styles.typeButtonText,
            postType === 'story' && styles.typeButtonTextActive
          ]}>
            Story
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.userInfo}>
          <Image source={{ uri: user?.profileImage || 'https://www.google.com/imgres?q=guest%20user%20icon&imgurl=https%3A%2F%2Ficons.veryicon.com%2Fpng%2Fo%2Fmiscellaneous%2Fyouyinzhibo%2Fguest.png&imgrefurl=https%3A%2F%2Fwww.veryicon.com%2Ficons%2Fmiscellaneous%2Fyouyinzhibo%2Fguest.html&docid=fozCUirYUSjGLM&tbnid=u-c9d262PYbUoM&vet=12ahUKEwii7fb6paOPAxXYlWoFHXYBLpUQM3oECBYQAA..i&w=512&h=512&hcb=2&ved=2ahUKEwii7fb6paOPAxXYlWoFHXYBLpUQM3oECBYQAA' }} style={styles.avatar} />
          <Text style={styles.userName}>{user?.name}</Text>
        </View>

        <TextInput
          style={styles.textInput}
          placeholder={postType === 'post' ? "What's on your mind?" : "Share a moment..."}
          placeholderTextColor={colors.textSecondary}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        {selectedMedia && (
          <View style={styles.mediaContainer}>
            <Image source={{ uri: selectedMedia }} style={styles.mediaPreview} />
            <TouchableOpacity style={styles.removeButton} onPress={removeMedia}>
              <X size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.mediaButtons}>
          <TouchableOpacity style={styles.mediaButton} onPress={pickImage}>
            <ImageIcon size={24} color={colors.primary} />
            <Text style={styles.mediaButtonText}>Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.mediaButton} onPress={takePhoto}>
            <Camera size={24} color={colors.primary} />
            <Text style={styles.mediaButtonText}>Camera</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      <SuccessPopup
        message={successMessage}
        visible={showSuccessPopup}
        onHide={() => setShowSuccessPopup(false)}
      />
    </View>
  );
}

const createStyles = (colors: any, fontSize: string) => {
  const baseFontSize = fontSize === 'small' ? 14 : fontSize === 'large' ? 18 : 16;
  
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 5,
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    title: {
      fontSize: baseFontSize + 8,
      fontFamily: 'Nunito-Bold',
      color: colors.text,
    },
    postButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 20,
      paddingVertical: 8,
      borderRadius: 20,
    },
    postButtonDisabled: {
      opacity: 0.5,
    },
    postButtonText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: '#FFFFFF',
    },
    typeSelector: {
      flexDirection: 'row',
      marginHorizontal: 20,
      marginVertical: 16,
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 4,
    },
    typeButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 12,
      borderRadius: 8,
    },
    typeButtonActive: {
      backgroundColor: colors.primary + '20',
    },
    typeButtonText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.textSecondary,
    },
    typeButtonTextActive: {
      color: colors.primary,
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
    },
    userInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: 12,
    },
    userName: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
    },
    textInput: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 16,
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.text,
      minHeight: 120,
      textAlignVertical: 'top',
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 16,
    },
    mediaContainer: {
      position: 'relative',
      marginBottom: 16,
    },
    mediaPreview: {
      width: '100%',
      height: 200,
      borderRadius: 12,
    },
    removeButton: {
      position: 'absolute',
      top: 8,
      right: 8,
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    mediaButtons: {
      flexDirection: 'row',
      gap: 16,
      marginBottom: 20,
    },
    mediaButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: colors.surface,
      paddingVertical: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    mediaButtonText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.primary,
    },
  });
};