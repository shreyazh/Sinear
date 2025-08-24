import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { Settings, Moon, Sun, Type, Bell, Shield, CircleHelp as HelpCircle, LogOut, ChevronRight, Star, Users, Heart, Camera } from 'lucide-react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function ProfileScreen() {
  const { colors, fontSize, isDark, toggleTheme, setFontSize } = useTheme();
  const { user, signOut, updateUser } = useAuth();
  const [isChangingImage, setIsChangingImage] = useState(false);

  const handleLogout = async () => {
    await signOut();
    router.replace('/(auth)/login');
  };

  const requestPermissions = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant camera roll permissions to change your profile image.');
        return false;
      }
    }
    return true;
  };

  const changeProfileImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    setIsChangingImage(true);
    
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        updateUser({ profileImage: result.assets[0].uri });
        Alert.alert('Success', 'Profile image updated successfully!');
      }
    } catch (error) {
      console.error('Error changing profile image:', error);
      Alert.alert('Error', 'Failed to update profile image. Please try again.');
    } finally {
      setIsChangingImage(false);
    }
  };

  const styles = createStyles(colors, fontSize);

  const stats = [
    { label: 'Posts', value: '24', icon: <Type size={20} color={colors.primary} /> },
    { label: 'Following', value: '156', icon: <Users size={20} color={colors.primary} /> },
    { label: 'Followers', value: '89', icon: <Heart size={20} color={colors.primary} /> },
  ];

  const settingsOptions = [
    { 
      id: 'notifications', 
      title: 'Notifications', 
      icon: <Bell size={20} color={colors.textSecondary} />,
      onPress: () => console.log('Notifications')
    },
    { 
      id: 'privacy', 
      title: 'Privacy & Security', 
      icon: <Shield size={20} color={colors.textSecondary} />,
      onPress: () => console.log('Privacy')
    },
    { 
      id: 'help', 
      title: 'Help & Support', 
      icon: <HelpCircle size={20} color={colors.textSecondary} />,
      onPress: () => console.log('Help')
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <TouchableOpacity 
            style={styles.profileImageContainer}
            onPress={changeProfileImage}
            disabled={isChangingImage}
          >
            <Image 
              source={{ uri: user?.profileImage || 'https://www.google.com/imgres?q=guest%20user%20icon&imgurl=https%3A%2F%2Ficons.veryicon.com%2Fpng%2Fo%2Fmiscellaneous%2Fyouyinzhibo%2Fguest.png&imgrefurl=https%3A%2F%2Fwww.veryicon.com%2Ficons%2Fmiscellaneous%2Fyouyinzhibo%2Fguest.html&docid=fozCUirYUSjGLM&tbnid=u-c9d262PYbUoM&vet=12ahUKEwii7fb6paOPAxXYlWoFHXYBLpUQM3oECBYQAA..i&w=512&h=512&hcb=2&ved=2ahUKEwii7fb6paOPAxXYlWoFHXYBLpUQM3oECBYQAA' }} 
              style={styles.profileImage} 
            />
            <View style={styles.cameraOverlay}>
              <Camera size={20} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
          <Text style={styles.name}>{user?.name || 'Guest User'}</Text>
          <Text style={styles.email}>{user?.email || 'guest@example.com'}</Text>
          
          {user?.isVerified && (
            <View style={styles.verifiedBadge}>
              <Star size={16} color={colors.warning} fill={colors.warning} />
              <Text style={styles.verifiedText}>Verified Account</Text>
            </View>
          )}

          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statItem}>
              {stat.icon}
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            {isDark ? <Moon size={20} color={colors.textSecondary} /> : <Sun size={20} color={colors.textSecondary} />}
            <Text style={styles.settingTitle}>Dark Mode</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Type size={20} color={colors.textSecondary} />
            <Text style={styles.settingTitle}>Font Size</Text>
          </View>
          <View style={styles.fontSizeButtons}>
            {(['small', 'medium', 'large'] as const).map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.fontSizeButton,
                  fontSize === size && styles.fontSizeButtonActive,
                ]}
                onPress={() => setFontSize(size)}
              >
                <Text style={[
                  styles.fontSizeButtonText,
                  fontSize === size && styles.fontSizeButtonTextActive,
                ]}>
                  {size.charAt(0).toUpperCase() + size.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Settings</Text>
        
        {settingsOptions.map((option) => (
          <TouchableOpacity key={option.id} style={styles.settingItem} onPress={option.onPress}>
            <View style={styles.settingLeft}>
              {option.icon}
              <Text style={styles.settingTitle}>{option.title}</Text>
            </View>
            <ChevronRight size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={colors.error} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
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
      backgroundColor: colors.surface,
      paddingTop: 12,
      paddingBottom: 5,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    profileSection: {
      alignItems: 'center',
      paddingHorizontal: 20,
      marginBottom: 20,
    },
    profileImage: {
      width: 80,
      height: 80,
      borderRadius: 40,
    },
    profileImageContainer: {
      position: 'relative',
      marginBottom: 12,
    },
    cameraOverlay: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.background,
    },
    name: {
      fontSize: baseFontSize + 6,
      fontFamily: 'Nunito-Bold',
      color: colors.text,
      marginBottom: 4,
    },
    email: {
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
      marginBottom: 8,
    },
    verifiedBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.warning + '20',
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 12,
      gap: 4,
      marginBottom: 16,
    },
    verifiedText: {
      fontSize: baseFontSize - 2,
      fontFamily: 'Nunito-SemiBold',
      color: colors.warning,
    },
    editButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 24,
      paddingVertical: 6,
      borderRadius: 12,
    },
    editButtonText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: '#FFFFFF',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingHorizontal: 20,
    },
    statItem: {
      alignItems: 'center',
      gap: 4,
    },
    statValue: {
      fontSize: baseFontSize + 4,
      fontFamily: 'Nunito-Bold',
      color: colors.text,
    },
    statLabel: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    settingsSection: {
      marginTop: 24,
      backgroundColor: colors.surface,
      marginHorizontal: 16,
      borderRadius: 12,
      padding: 16,
    },
    sectionTitle: {
      fontSize: baseFontSize + 2,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
      marginBottom: 16,
    },
    settingItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    settingLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flex: 1,
    },
    settingTitle: {
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.text,
    },
    fontSizeButtons: {
      flexDirection: 'row',
      gap: 8,
    },
    fontSizeButton: {
      paddingHorizontal: 12,
      paddingVertical: 4,
      backgroundColor: colors.background,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    fontSizeButtonActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    fontSizeButtonText: {
      fontSize: baseFontSize - 2,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
    },
    fontSizeButtonTextActive: {
      color: '#FFFFFF',
    },
    logoutSection: {
      margin: 16,
      marginTop: 24,
    },
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      backgroundColor: colors.surface,
      paddingVertical: 6,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.error + '40',
    },
    logoutText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.error,
    },
  });
};