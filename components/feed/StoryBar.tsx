import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Story {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  isViewed: boolean;
}

interface StoryBarProps {
  stories: Story[];
}

export default function StoryBar({ stories }: StoryBarProps) {
  const { colors, fontSize } = useTheme();

  const styles = createStyles(colors, fontSize);

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity style={styles.addStoryContainer}>
          <View style={styles.addStoryButton}>
            <Plus size={24} color={colors.primary} />
          </View>
          <Text style={styles.storyLabel}>Your story</Text>
        </TouchableOpacity>

        {stories.map((story) => (
          <TouchableOpacity key={story.id} style={styles.storyContainer}>
            <LinearGradient
              colors={story.isViewed ? [colors.border, colors.border] : [colors.primary, colors.secondary]}
              style={styles.gradientBorder}
            >
              <View style={styles.imageContainer}>
                <Image source={{ uri: story.user.avatar }} style={styles.storyImage} />
              </View>
            </LinearGradient>
            <Text style={styles.storyLabel} numberOfLines={1}>
              {story.user.name.split(' ')[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const createStyles = (colors: any, fontSize: string) => {
  const baseFontSize = fontSize === 'small' ? 10 : fontSize === 'large' ? 14 : 12;
  
  return StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    scrollContent: {
      paddingHorizontal: 16,
      gap: 12,
    },
    addStoryContainer: {
      alignItems: 'center',
      width: 64,
    },
    addStoryButton: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.background,
      borderWidth: 2,
      borderColor: colors.border,
      borderStyle: 'dashed',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    storyContainer: {
      alignItems: 'center',
      width: 64,
    },
    gradientBorder: {
      width: 60,
      height: 60,
      borderRadius: 30,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    imageContainer: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: colors.surface,
      justifyContent: 'center',
      alignItems: 'center',
    },
    storyImage: {
      width: 48,
      height: 48,
      borderRadius: 24,
    },
    storyLabel: {
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.text,
      textAlign: 'center',
    },
  });
};