import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { router, Link } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { Phone, CreditCard, Check } from 'lucide-react-native';

interface VerificationStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  icon: React.ReactNode;
}

export default function VerifyScreen() {
  const { colors, fontSize } = useTheme();
  const { updateUser } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [verificationData, setVerificationData] = useState({
    phoneOtp: '',
    aadharNumber: '',
    aadharOtp: '',
  });
  const [isVerifying, setIsVerifying] = useState(false);

  const steps: VerificationStep[] = [
    {
      id: 'phone',
      title: 'Verify Phone Number',
      description: 'Enter the OTP sent to your phone',
      completed: false,
      icon: <Phone size={24} color={colors.primary} />,
    },
    {
      id: 'aadhar',
      title: 'Verify Identity',
      description: 'Enter your Aadhar number for verification',
      completed: false,
      icon: <CreditCard size={24} color={colors.primary} />,
    },
    {
      id: 'complete',
      title: 'Verification Complete',
      description: 'Your account has been successfully verified',
      completed: true,
      icon: <Check size={24} color={colors.success} />,
    },
  ];

  const handlePhoneVerification = async () => {
    if (!verificationData.phoneOtp.trim() || verificationData.phoneOtp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter a valid 6-digit OTP');
      return;
    }
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setCurrentStep(1);
  };

  const handleAadharVerification = async () => {
    try {
      console.log('Starting Aadhar verification...');
      setIsVerifying(true);
      
      if (!verificationData.aadharNumber.trim() || verificationData.aadharNumber.length !== 12) {
        Alert.alert('Invalid Aadhar', 'Please enter a valid 12-digit Aadhar number');
        setIsVerifying(false);
        return;
      }
      
      console.log('Aadhar number is valid, simulating API call...');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('API call completed, updating step...');
      setCurrentStep(2);
      
      console.log('Updating user data...');
      updateUser({ aadharVerified: true, isVerified: true });
      
      console.log('Setting up navigation timeout...');
      setTimeout(() => {
        console.log('Navigating to tabs...');
        router.replace('/(tabs)');
      }, 2000);
      
    } catch (error) {
      console.error('Error in handleAadharVerification:', error);
      Alert.alert('Error', 'Something went wrong during verification. Please try again.');
      setIsVerifying(false);
    }
  };

  const resendOtp = () => {
    Alert.alert('OTP Sent', 'A new OTP has been sent to your phone number');
  };

  const styles = createStyles(colors, fontSize);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Account Verification</Text>
        <Text style={styles.subtitle}>Complete these steps to secure your account</Text>
      </View>

      <View style={styles.progressContainer}>
        {steps.map((step, index) => (
          <View key={step.id} style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <View style={[
                styles.stepIcon,
                index <= currentStep ? styles.stepIconActive : styles.stepIconInactive,
                index < currentStep && styles.stepIconCompleted,
              ]}>
                {step.icon}
              </View>
              <View style={styles.stepContent}>
                <Text style={[
                  styles.stepTitle,
                  index <= currentStep && styles.stepTitleActive,
                ]}>
                  {step.title}
                </Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            </View>

            {index === currentStep && (
              <View style={styles.stepForm}>
                {currentStep === 0 && (
                  <>
                    <TextInput
                      style={styles.input}
                      placeholder="Enter 6-digit OTP"
                      placeholderTextColor={colors.textSecondary}
                      value={verificationData.phoneOtp}
                      onChangeText={(text) => setVerificationData({
                        ...verificationData,
                        phoneOtp: text.replace(/[^0-9]/g, '').slice(0, 6)
                      })}
                      keyboardType="numeric"
                      maxLength={6}
                    />
                    <View style={styles.buttonRow}>
                      <TouchableOpacity style={styles.secondaryButton} onPress={resendOtp}>
                        <Text style={styles.secondaryButtonText}>Resend OTP</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.primaryButton} onPress={handlePhoneVerification}>
                        <Text style={styles.primaryButtonText}>Verify</Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}

                {currentStep === 1 && (
                  <>
                    <TextInput
                      style={styles.input}
                      placeholder="Enter 12-digit Aadhar number"
                      placeholderTextColor={colors.textSecondary}
                      value={verificationData.aadharNumber}
                      onChangeText={(text) => setVerificationData({
                        ...verificationData,
                        aadharNumber: text.replace(/[^0-9]/g, '').slice(0, 12)
                      })}
                      keyboardType="numeric"
                      maxLength={12}
                    />
                    <TouchableOpacity 
                      style={[styles.fullButton, isVerifying && styles.disabledButton]} 
                      onPress={handleAadharVerification}
                      disabled={isVerifying}
                    >
                      <Text style={styles.primaryButtonText}>
                        {isVerifying ? 'Verifying...' : 'Verify Identity'}
                      </Text>
                    </TouchableOpacity>
                  </>
                )}

                {currentStep === 2 && (
                  <View style={styles.completionContainer}>
                    <Text style={styles.completionText}>
                      Account verified successfully! Redirecting to app...
                    </Text>
                  </View>
                )}
              </View>
            )}

            {index < steps.length - 1 && index < currentStep && (
              <View style={styles.stepConnector} />
            )}
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Link href="/(auth)/login" asChild>
          <TouchableOpacity>
            <Text style={styles.linkText}>Back to Sign In</Text>
          </TouchableOpacity>
        </Link>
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
    content: {
      padding: 24,
      paddingTop: 60,
    },
    header: {
      alignItems: 'center',
      marginBottom: 40,
    },
    title: {
      fontSize: baseFontSize + 16,
      fontFamily: 'Nunito-Bold',
      color: colors.text,
      marginBottom: 8,
    },
    subtitle: {
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
      textAlign: 'center',
    },
    progressContainer: {
      gap: 24,
    },
    stepContainer: {
      position: 'relative',
    },
    stepHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    stepIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
    },
    stepIconInactive: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
    },
    stepIconActive: {
      backgroundColor: colors.primary + '20',
      borderColor: colors.primary,
    },
    stepIconCompleted: {
      backgroundColor: colors.success,
      borderColor: colors.success,
    },
    stepContent: {
      flex: 1,
    },
    stepTitle: {
      fontSize: baseFontSize + 2,
      fontFamily: 'Nunito-SemiBold',
      color: colors.textSecondary,
      marginBottom: 4,
    },
    stepTitleActive: {
      color: colors.text,
    },
    stepDescription: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    stepForm: {
      marginTop: 16,
      marginLeft: 64,
      gap: 16,
    },
    input: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: 16,
      height: 56,
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.text,
    },
    buttonRow: {
      flexDirection: 'row',
      gap: 12,
    },
    primaryButton: {
      flex: 1,
      backgroundColor: colors.primary,
      borderRadius: 12,
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
    },
    secondaryButton: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
    },
    fullButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
    },
    disabledButton: {
      backgroundColor: colors.textSecondary,
      opacity: 0.6,
    },
    primaryButtonText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: '#FFFFFF',
    },
    secondaryButtonText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
    },
    stepConnector: {
      position: 'absolute',
      left: 23,
      top: 48,
      width: 2,
      height: 40,
      backgroundColor: colors.border,
    },
    completionContainer: {
      padding: 20,
      backgroundColor: colors.success + '20',
      borderRadius: 12,
      alignItems: 'center',
    },
    completionText: {
      fontSize: baseFontSize,
      fontFamily: 'OpenSans-Regular',
      color: colors.success,
      textAlign: 'center',
    },
    footer: {
      alignItems: 'center',
      marginTop: 40,
    },
    linkText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.primary,
    },
  });
};