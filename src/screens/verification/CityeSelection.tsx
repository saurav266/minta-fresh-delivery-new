import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RootStackParamList } from '../../types/type';
import { COLORS } from '../../themes/theme';
import { updateDeliveryPartner } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';

const { width } = Dimensions.get('window');

const CitySelection = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [city] = useState('Ranchi');
  const [loading, setLoading] = useState(false);
  const { deliveryId } = useAuth();
  const { data: currentDelivery, refetch } = useDeliveryPartner(deliveryId as string);

  const handleNext = async () => {
    try {
      setLoading(true);
      const update = currentDelivery?.data.status === "NEW";

      if (update) {
        const response = await updateDeliveryPartner(deliveryId || '2', {
          city,
          status: 'PERSONAL_DETAILS_NOT_FILLED',
        });

        // invalidate the delivery partner cache
        refetch();

        if (response.success) {
          navigation.reset({ index: 0, routes: [{ name: 'PersonalDetails' }] });
        } else {
          Alert.alert('Update Failed', response.message || 'Something went wrong');
        }
      } else {
        navigation.goBack();
      }
    } catch (error) {
      console.error('❌ Error in handleNext:', error);
      Alert.alert('Error', 'Failed to update city. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View style={styles.container}>

        {/* 1. TOP CURVED BACKGROUND */}
        <View style={styles.topBackground}>
          <SafeAreaView>
            <View style={styles.header}>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.backBtn}
              >
                <Icon name="arrow-left" size={24} color={COLORS.primary} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Location</Text>
              <View style={{ width: 40 }} />
            </View>

            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>Where are you{'\n'}delivering today?</Text>
              <Text style={styles.bannerSubtitle}>Select your operation base.</Text>
            </View>
          </SafeAreaView>

          {/* Decorative giant icon in background */}
          <Icon name="map-marker" size={180} color={COLORS.white} style={styles.bgIcon} />
        </View>

        {/* 2. MAIN CONTENT AREA */}
        <View style={styles.contentContainer}>

          {/* Floating City Card */}
          <View style={styles.floatingCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardLabel}>SELECTED CITY</Text>
              <Icon name="check-decagram" size={20} color={COLORS.primary} />
            </View>

            <View style={styles.cityRow}>
              <View style={styles.iconCircle}>
                <Icon name="city" size={28} color={COLORS.primary} />
              </View>
              <View style={styles.cityInfo}>
                <Text style={styles.cityText}>{city}</Text>
                <Text style={styles.stateText}>Jharkhand, India</Text>
              </View>
            </View>

            <View style={styles.separator} />

            <View style={styles.statusRow}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Currently Active</Text>
            </View>
          </View>

          {/* Info Section */}
          <View style={styles.infoSection}>
            <Icon name="information-outline" size={20} color={COLORS.textSecondary} />
            <Text style={styles.infoText}>
              We are expanding rapidly. New cities will be added to the network soon.
            </Text>
          </View>

          {/* Hidden Input */}
          <TextInput value={city} editable={false} style={{ height: 0, opacity: 0 }} />
        </View>

        {/* 3. BOTTOM ACTION BAR */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[styles.mainButton, loading && { opacity: 0.8 }]}
            onPress={handleNext}
            disabled={loading}
            activeOpacity={0.9}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} size="small" />
            ) : (
              <View style={styles.btnInner}>
                <Text style={styles.buttonText}>Confirm & Continue</Text>
                <Icon name="arrow-right-circle" size={22} color={COLORS.white} style={{ marginLeft: 10 }} />
              </View>
            )}
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  /* Top Section */
  topBackground: {
    backgroundColor: COLORS.primary,
    height: '45%', // Takes up top part of screen
    borderBottomRightRadius: 60, // The curve effect
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  bgIcon: {
    position: 'absolute',
    right: -40,
    bottom: -20,
    opacity: 0.15, // Watermark effect
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
    opacity: 0.9,
  },
  bannerContent: {
    marginTop: 40,
  },
  bannerTitle: {
    fontSize: 32,
    color: COLORS.white,
    fontWeight: '800',
    lineHeight: 40,
  },
  bannerSubtitle: {
    color: COLORS.white,
    opacity: 0.8,
    fontSize: 16,
    marginTop: 10,
  },

  /* Content */
  contentContainer: {
    flex: 1,
    paddingHorizontal: 25,
    marginTop: -50, // Pulls content up to overlap header
  },

  /* Card Style */
  floatingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 25,
    // Heavy Shadow for "Floating" look
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardLabel: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: '700',
    letterSpacing: 1,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.secondary, // Assuming light color
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  cityInfo: {
    flex: 1,
  },
  cityText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  stateText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 20,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50', // Green for active
    marginRight: 8,
  },
  statusText: {
    color: '#4CAF50',
    fontWeight: '600',
    fontSize: 13,
  },

  /* Info */
  infoSection: {
    flexDirection: 'row',
    marginTop: 30,
    paddingHorizontal: 10,
    opacity: 0.6,
  },
  infoText: {
    marginLeft: 10,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
    flex: 1,
  },

  /* Bottom Bar */
  bottomContainer: {
    padding: 25,
    paddingBottom: Platform.OS === 'ios' ? 30 : 25,
  },
  mainButton: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  btnInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default CitySelection;