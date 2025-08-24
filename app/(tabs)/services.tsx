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
import { Search, Filter, Star, Clock, MapPin } from 'lucide-react-native';
import { router } from 'expo-router';

interface Service {
  id: string;
  professional: {
    name: string;
    avatar: string;
    specialization: string;
    experience: string;
  };
  service: {
    title: string;
    description: string;
    price: string;
    duration: string;
    location: string;
  };
  rating: number;
  reviews: number;
  availability: string;
}

const mockServices: Service[] = [
  {
    id: '1',
    professional: {
      name: 'Dr. Priya Sharma',
      avatar: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=200',
      specialization: 'General Physician',
      experience: '15 years',
    },
    service: {
      title: 'Home Health Consultation',
      description: 'Complete health checkup at your home with detailed consultation',
      price: '₹800',
      duration: '45 min',
      location: 'Home Visit',
    },
    rating: 4.8,
    reviews: 124,
    availability: 'Available Today',
  },
  {
    id: '2',
    professional: {
      name: 'Pandit Raj Kumar',
      avatar: 'https://images.forbesindia.com/media/images/2019/Nov/img_124197_panditrajkm900x600.jpg',
      specialization: 'Vedic Astrologer',
      experience: '25 years',
    },
    service: {
      title: 'Personal Horoscope Reading',
      description: 'Detailed horoscope analysis and future predictions with remedies',
      price: '₹500',
      duration: '30 min',
      location: 'Video Call',
    },
    rating: 4.9,
    reviews: 89,
    availability: 'Next Available: Tomorrow',
  },
  {
    id: '3',
    professional: {
      name: 'Chef Ramesh',
      avatar: 'https://www.restaurantindia.in/east/2017/images/speakers/ramesh-javvaji.jpg',
      specialization: 'Traditional Cuisine',
      experience: '20 years',
    },
    service: {
      title: 'Cooking Session',
      description: 'Learn traditional recipes and cooking techniques',
      price: '₹300',
      duration: '60 min',
      location: 'Your Kitchen',
    },
    rating: 4.7,
    reviews: 67,
    availability: 'Available This Week',
  },
];

export default function ServicesScreen() {
  const { colors, fontSize } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Healthcare', 'Spiritual', 'Education', 'Wellness'];

  const filteredServices = mockServices.filter(service =>
    service.professional.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.professional.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBookService = (serviceId: string) => {
    router.push(`/(modals)/book-service?id=${serviceId}`);
  };

  const styles = createStyles(colors, fontSize);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Professional Services</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchWrapper}>
          <Search size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search services or professionals..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  style={{ flexGrow: 0, backgroundColor: colors.surface }}
  contentContainerStyle={styles.categoriesContent}
>
  {categories.map((category) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryButton,
        selectedCategory === category && styles.categoryButtonActive,
      ]}
      onPress={() => setSelectedCategory(category)}
    >
      <Text
        style={[
          styles.categoryText,
          selectedCategory === category && styles.categoryTextActive,
        ]}
      >
        {category}
      </Text>
    </TouchableOpacity>
  ))}
</ScrollView>

      <ScrollView style={styles.servicesList} showsVerticalScrollIndicator={false}>
        {filteredServices.map((service) => (
          <TouchableOpacity key={service.id} style={styles.serviceCard}>
            <View style={styles.serviceHeader}>
              <Image source={{ uri: service.professional.avatar }} style={styles.professionalAvatar} />
              <View style={styles.professionalInfo}>
                <Text style={styles.professionalName}>{service.professional.name}</Text>
                <Text style={styles.specialization}>{service.professional.specialization}</Text>
                <Text style={styles.experience}>{service.professional.experience} experience</Text>
              </View>
              <View style={styles.ratingContainer}>
                <Star size={16} color={colors.warning} fill={colors.warning} />
                <Text style={styles.rating}>{service.rating}</Text>
                <Text style={styles.reviews}>({service.reviews})</Text>
              </View>
            </View>

            <View style={styles.serviceContent}>
              <Text style={styles.serviceTitle}>{service.service.title}</Text>
              <Text style={styles.serviceDescription}>{service.service.description}</Text>
              
              <View style={styles.serviceDetails}>
                <View style={styles.detailItem}>
                  <Clock size={16} color={colors.textSecondary} />
                  <Text style={styles.detailText}>{service.service.duration}</Text>
                </View>
                <View style={styles.detailItem}>
                  <MapPin size={16} color={colors.textSecondary} />
                  <Text style={styles.detailText}>{service.service.location}</Text>
                </View>
              </View>

              <View style={styles.serviceFooter}>
                <View style={styles.priceContainer}>
                  <Text style={styles.price}>{service.service.price}</Text>
                  <Text style={styles.availability}>{service.availability}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.bookButton}
                  onPress={() => handleBookService(service.id)}
                >
                  <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
              </View>
            </View>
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
    filterButton: {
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
    categoriesContainer: {
      backgroundColor: 'colors.surface',
      paddingVertical: 10,
      marginVertical: 0,
    },
    
    categoriesContent: {
      flexDirection: 'row',
      gap: 8,
      paddingHorizontal: 20,
      alignItems: 'center',
    },
   
    categoryButton: {
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: colors.background,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      height: 40,
      justifyContent: 'center',
    },
    categoryButtonActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    categoryText: {
      fontSize: baseFontSize - 1,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
    },
    categoryTextActive: {
      color: '#FFFFFF',
    },
    servicesList: {
      flex: 1,
    },
    serviceCard: {
      backgroundColor: colors.surface,
      marginHorizontal: 16,
      marginVertical: 8,
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    serviceHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    professionalAvatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      marginRight: 12,
    },
    professionalInfo: {
      flex: 1,
    },
    professionalName: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
      marginBottom: 2,
    },
    specialization: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.primary,
      marginBottom: 2,
    },
    experience: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    rating: {
      fontSize: baseFontSize - 1,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
    },
    reviews: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    serviceContent: {
      gap: 8,
    },
    serviceTitle: {
      fontSize: baseFontSize + 2,
      fontFamily: 'Nunito-SemiBold',
      color: colors.text,
      marginBottom: 4,
    },
    serviceDescription: {
      fontSize: baseFontSize - 1,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
      lineHeight: (baseFontSize - 1) * 1.4,
    },
    serviceDetails: {
      flexDirection: 'row',
      gap: 16,
      marginVertical: 8,
    },
    detailItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    detailText: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.textSecondary,
    },
    serviceFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    priceContainer: {
      flex: 1,
    },
    price: {
      fontSize: baseFontSize + 4,
      fontFamily: 'Nunito-Bold',
      color: colors.primary,
      marginBottom: 2,
    },
    availability: {
      fontSize: baseFontSize - 2,
      fontFamily: 'OpenSans-Regular',
      color: colors.success,
    },
    bookButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 8,
    },
    bookButtonText: {
      fontSize: baseFontSize,
      fontFamily: 'Nunito-SemiBold',
      color: '#FFFFFF',
    },
  });
};