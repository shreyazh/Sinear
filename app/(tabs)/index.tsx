import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import { Settings, Bell } from 'lucide-react-native';
import StoryBar from '@/components/feed/StoryBar';
import PostCard from '@/components/feed/PostCard';
import { dataService, Post } from '@/services/dataService';
import { mockStories } from '@/data/mockData';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { colors, fontSize } = useTheme();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    loadPosts();
  }, []);

  // Refresh posts when screen comes into focus
  useEffect(() => {
    const interval = setInterval(() => {
      loadPosts();
    }, 5000); // Refresh every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const loadPosts = async () => {
    try {
      const fetchedPosts = await dataService.getPosts();
      setPosts(fetchedPosts);
    } catch (error) {
      console.error('Error loading posts:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  };

  const handleLike = async (postId: string) => {
    try {
      const post = posts.find(p => p.id === postId);
      if (post) {
        const newLiked = !post.liked;
        await dataService.updatePostLikes(postId, newLiked);
        setPosts(posts.map(p => 
          p.id === postId 
            ? { ...p, liked: newLiked, likes: newLiked ? p.likes + 1 : p.likes - 1 }
            : p
        ));
      }
    } catch (error) {
      console.error('Error updating like:', error);
    }
  };

  const handleDelete = async (postId: string) => {
    try {
      const success = await dataService.deletePost(postId);
      if (success) {
        setPosts(posts.filter(p => p.id !== postId));
        Alert.alert('Success', 'Post deleted successfully!');
      } else {
        Alert.alert('Error', 'Failed to delete post.');
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      Alert.alert('Error', 'Failed to delete post.');
    }
  };

  const styles = createStyles(colors, fontSize);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greeting}>Good morning,</Text>
          <Text style={styles.userName}>{user?.name || 'Friend'}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Bell size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push('/(modals)/settings')}
          >
            <Settings size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <StoryBar stories={mockStories} />
        
        <View style={styles.postsContainer}>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
              onComment={(postId) => console.log('Comment on:', postId)}
              onShare={(postId) => console.log('Share:', postId)}
              onUserPress={(userId) => console.log('User profile:', userId)}
              onDelete={handleDelete}
            />
          ))}
        </View>
      </ScrollView>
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
    headerLeft: {
      flex: 1,
    },
    greeting: {
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    userName: {
      fontSize: baseFontSize + 8,
      fontFamily: 'Nunito-Bold',
      color: colors.text,
    },
    headerRight: {
      flexDirection: 'row',
      gap: 8,
    },
    iconButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
    },
    content: {
      flex: 1,
    },
    postsContainer: {
      paddingBottom: 20,
    },
  });
};
