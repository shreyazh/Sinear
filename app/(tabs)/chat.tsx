import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
} from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Search, CreditCard as Edit } from 'lucide-react-native';
import { router } from 'expo-router';

interface ChatItem {
  id: string;
  user: {
    name: string;
    avatar: string;
    isOnline: boolean;
  };
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

const mockChats: ChatItem[] = [
  {
    id: '1',
    user: {
      name: 'Dr. Priya Sharma',
      avatar: 'https://images.forbesindia.com/media/images/2022/Feb/img_178811_priyasharmazestmoney.jpg',
      isOnline: true,
    },
    lastMessage: 'Your appointment is confirmed for tomorrow at 3 PM',
    timestamp: '2 min ago',
    unreadCount: 1,
  },
  {
    id: '2',
    user: {
      name: 'Ramesh Kumar',
      avatar: 'https://media.licdn.com/dms/image/v2/D5603AQGytt7KydIv9Q/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1672741940124?e=2147483647&v=beta&t=TTQkhP_s-TwNCUE2EXaTPNBYzlPHyWEyO7YhRJmRBWo',
      isOnline: false,
    },
    lastMessage: 'Thank you for sharing that recipe! I tried it yesterday.',
    timestamp: '1 hour ago',
    unreadCount: 0,
  },
  {
    id: '3',
    user: {
      name: 'Madhulika Auntie',
      avatar: 'https://media.istockphoto.com/id/1349340136/photo/portrait-of-a-happy-senior-woman.jpg?s=612x612&w=0&k=20&c=TlS1DcZPcrkl_tszG8qJLivpualsXqyDCu7Ha5iKZrA=',
      isOnline: true,
    },
    lastMessage: 'Good morning! How are you feeling today?',
    timestamp: '3 hours ago',
    unreadCount: 2,
  },
];

export default function ChatScreen() {
  const { colors, fontSize } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [chats] = useState(mockChats);

  const filteredChats = chats.filter(chat =>
    chat.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const styles = createStyles(colors, fontSize);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <TouchableOpacity style={styles.newChatButton}>
          <Edit size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchWrapper}>
          <Search size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search conversations..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView style={styles.chatList} showsVerticalScrollIndicator={false}>
        {filteredChats.map((chat) => (
          <TouchableOpacity
            key={chat.id}
            style={styles.chatItem}
            onPress={() => router.push(`/(modals)/chat-detail?id=${chat.id}`)}
          >
            <View style={styles.avatarContainer}>
              <Image source={{ uri: chat.user.avatar }} style={styles.avatar} />
              {chat.user.isOnline && <View style={styles.onlineIndicator} />}
            </View>
            
            <View style={styles.chatContent}>
              <View style={styles.chatHeader}>
                <Text style={styles.userName}>{chat.user.name}</Text>
                <Text style={styles.timestamp}>{chat.timestamp}</Text>
              </View>
              <Text style={styles.lastMessage} numberOfLines={1}>
                {chat.lastMessage}
              </Text>
            </View>

            {chat.unreadCount > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{chat.unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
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
    title: {
      fontSize: baseFontSize + 8,
      fontFamily: 'Nunito-Bold',
      color: colors.text,
    },
    newChatButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
    },
    searchContainer: {
      padding: 16,
      backgroundColor: colors.surface,
    },
    searchWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      borderRadius: 12,
      paddingHorizontal: 16,
      height: 48,
    },
    searchIcon: {
      marginRight: 12,
    },
    searchInput: {
      flex: 1,
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.text,
    },
    chatList: {
      flex: 1,
    },
    chatItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    avatarContainer: {
      position: 'relative',
      marginRight: 16,
    },
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
    },
    onlineIndicator: {
      position: 'absolute',
      bottom: 2,
      right: 2,
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.success,
      borderWidth: 2,
      borderColor: colors.surface,
    },
    chatContent: {
      flex: 1,
    },
    chatHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 4,
    },
    userName: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
    },
    timestamp: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    lastMessage: {
      fontSize: baseFontSize - 1,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    unreadBadge: {
      backgroundColor: colors.primary,
      borderRadius: 10,
      minWidth: 20,
      height: 20,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 6,
      marginLeft: 8,
    },
    unreadText: {
      fontSize: baseFontSize - 4,
      fontFamily: 'Nunito-Bold',
      color: '#FFFFFF',
    },
  });
};