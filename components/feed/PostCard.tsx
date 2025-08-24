import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { Heart, MessageCircle, Share, MoveHorizontal as MoreHorizontal, Trash2 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface Post {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  content: string;
  media?: string;
  type: 'post' | 'story';
  timestamp: number;
  likes: number;
  liked: boolean;
  comments: number;
  shares: number;
}

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
  onUserPress: (userId: string) => void;
  onDelete?: (postId: string) => void;
}

export default function PostCard({ post, onLike, onComment, onShare, onUserPress, onDelete }: PostCardProps) {
  const { colors, fontSize } = useTheme();
  const { user } = useAuth();
  const [imageLoaded, setImageLoaded] = useState(false);

  const styles = createStyles(colors, fontSize);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.userInfo}
          onPress={() => onUserPress(post.userId)}
        >
          <Image source={{ uri: post.userImage }} style={styles.avatar} />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{post.userName}</Text>
            <Text style={styles.timestamp}>{new Date(post.timestamp).toLocaleDateString()}</Text>
          </View>
        </TouchableOpacity>
        {user?.isAdmin && onDelete ? (
          <TouchableOpacity 
            style={styles.deleteButton}
            onPress={() => onDelete(post.id)}
          >
            <Trash2 size={20} color={colors.error} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.moreButton}>
            <MoreHorizontal size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.content}>{post.content}</Text>

      {post.media && (
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: post.media }} 
            style={styles.postImage}
            onLoad={() => setImageLoaded(true)}
          />
        </View>
      )}

      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => onLike(post.id)}
        >
          <Heart 
            size={24} 
            color={post.liked ? colors.error : colors.textSecondary}
            fill={post.liked ? colors.error : 'transparent'}
          />
          <Text style={[styles.actionText, post.liked && { color: colors.error }]}>
            {post.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => onComment(post.id)}
        >
          <MessageCircle size={24} color={colors.textSecondary} />
          <Text style={styles.actionText}>{post.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => onShare(post.id)}
        >
          <Share size={24} color={colors.textSecondary} />
          <Text style={styles.actionText}>{post.shares}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const createStyles = (colors: any, fontSize: string) => {
  const baseFontSize = fontSize === 'small' ? 14 : fontSize === 'large' ? 18 : 16;
  
  return StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      marginVertical: 4,
      marginHorizontal: 16,
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    userInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: 12,
    },
    userDetails: {
      flex: 1,
    },
    userName: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
      marginBottom: 2,
    },
    timestamp: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    moreButton: {
      padding: 8,
    },
    deleteButton: {
      padding: 8,
    },
    content: {
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.text,
      lineHeight: baseFontSize * 1.4,
      marginBottom: 12,
    },
    imageContainer: {
      borderRadius: 8,
      overflow: 'hidden',
      marginBottom: 12,
    },
    postImage: {
      width: '100%',
      height: 200,
      resizeMode: 'cover',
    },
    actions: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      padding: 8,
    },
    actionText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.textSecondary,
    },
  });
};