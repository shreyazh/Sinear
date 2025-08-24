import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  aadharVerified: boolean;
  profileImage?: string;
  isVerified: boolean;
  isProfessional: boolean;
  isAdmin?: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (userData: Partial<User> & { password: string }) => Promise<boolean>;
  signOut: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Auth state check failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let mockUser: User;
      
      // Check for super admin account
      if (email === 'shre@yash.com' && password === '150703') {
        mockUser = {
          id: 'admin',
          email,
          name: 'Super Admin',
          phone: '+91-9999999999',
          aadharVerified: true,
          isVerified: true,
          isProfessional: true,
          isAdmin: true,
          profileImage: 'https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=200',
        };
      } else {
        // Regular user
        mockUser = {
          id: '1',
          email,
          name: 'Shreyash Srivastva',
          phone: '+91-9999999999',
          aadharVerified: true,
          isVerified: true,
          isProfessional: false,
          isAdmin: false,
          profileImage: 'https://media.licdn.com/dms/image/v2/D5603AQEmU2CRWfqfwA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1705508817304?e=2147483647&v=beta&t=ke4mpZA476hOSrvQ117suFO07ji2C0NnVatM5wC8Bxs',
        };
      }

      setUser(mockUser);
      await AsyncStorage.setItem('user', JSON.stringify(mockUser));
      return true;
    } catch (error) {
      console.error('Sign in failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    try {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newUser: User = {
        id: Math.random().toString(),
        email: userData.email!,
        name: userData.name!,
        phone: userData.phone!,
        aadharVerified: false,
        isVerified: false,
        isProfessional: false,
      };

      setUser(newUser);
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      return true;
    } catch (error) {
      console.error('Sign up failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setUser(null);
      await AsyncStorage.removeItem('user');
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  const updateUser = (userData: Partial<User>) => {
    try {
      console.log('updateUser called with:', userData);
      console.log('Current user:', user);
      
      if (user) {
        const updatedUser = { ...user, ...userData };
        console.log('Updated user:', updatedUser);
        setUser(updatedUser);
        AsyncStorage.setItem('user', JSON.stringify(updatedUser)).catch(error => {
          console.error('Error saving user to AsyncStorage:', error);
        });
      } else {
        console.warn('No user found when trying to update');
      }
    } catch (error) {
      console.error('Error in updateUser:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    signIn,
    signUp,
    signOut,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}