import React, { useEffect, useState, useCallback } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { getDeliveryById } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';
import { DeliveryPartner } from '../../types/delivery.types';
import { AppNavigation } from '../../types/type';
import { COLORS } from '../../themes/theme';
import Loader from '../../components/ui/Loader';

const ProfileStatus = ({ navigation }: AppNavigation) => {
  const { deliveryId, setAuthStatus } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [deliveryDetails, setDeliveryDetails] = useState<DeliveryPartner | null>(null);
  const [loading, setLoading] = useState(true); // 🌀 loading state

  // 🔄 Fetch delivery details
  const fetchDeliveryDetailsById = async () => {
    try {
      setLoading(true); // ✅ ensure spinner shows every time fetch starts
      const response = await getDeliveryById(deliveryId ?? '2');
      setDeliveryDetails(response.data);
    } catch (error) {
      console.error('Error fetching delivery details:', error);
    } finally {
      // small delay so spinner is visible (optional but helps)
      setTimeout(() => setLoading(false), 500);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchDeliveryDetailsById();
  }, []);

  // Pull to refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchDeliveryDetailsById();
    setRefreshing(false);
  }, []);

  // 🧠 Navigation logic
  useEffect(() => {
    if (!deliveryDetails) return;

    switch (deliveryDetails.status) {
      case 'CITY_SELECTION_NOT_SELECTED':
        navigation.reset({ index: 0, routes: [{ name: 'CitySelection' }] });
        break;
      case 'PERSONAL_DETAILS_NOT_FILLED':
        navigation.reset({ index: 0, routes: [{ name: 'PersonalDetails' }] });
        break;
      case 'DOCUMENTS_NOT_VERIFIED':
        navigation.reset({ index: 0, routes: [{ name: 'Documents' }] });
        break;
      case 'VEHICLE_CHOOSE_NOT_DONE':
        navigation.reset({ index: 0, routes: [{ name: 'VehicleSelection' }] });
        break;
      case 'ADDRESS_NOT_FILLED':
        navigation.reset({ index: 0, routes: [{ name: 'AddAddress' }] });
        break;
      case 'APPROVED':
        setAuthStatus(true);
        navigation.reset({ index: 0, routes: [{ name: 'BottomTab' }] });
        break;
      case 'REJECTED':
        setAuthStatus(false);
        break;
      default:
        break;
    }
  }, [deliveryDetails?.status]);

  // 🌀 Loading screen
  if (loading || !deliveryDetails) {
    return (
      <Loader />
    );
  }

  // 🎉 NEW user
  if (deliveryDetails.status === 'NEW') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.statusContainer}>
          <Icon name="account-plus" size={48} color={COLORS.highlight} />
          <Text style={styles.title}>Welcome to the Team!</Text>
          <Text style={styles.description}>
            You're one step away from becoming a delivery partner. Let's begin your setup!
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('CitySelection')}
          >
            <Text style={styles.buttonText}>Start Setup</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // 🕒 Pending Review
  if (deliveryDetails.status === 'PENDING') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.statusContainer}>
          <Icon name="timelapse" size={48} color={COLORS.accent} />
          <Text style={styles.title}>Profile Under Review</Text>
          <Text style={styles.description}>
            Your profile is being reviewed. You'll hear from us within 24-48 hours.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // 🚫 Blocked
  if (deliveryDetails.status === 'BLOCKED') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.statusContainer}>
          <Icon name="block-helper" size={48} color={COLORS.highlight} />
          <Text style={styles.title}>Account Blocked</Text>
          <Text style={styles.description}>
            {deliveryDetails.blockReason ||
              'Your account is currently blocked. Contact support for help resolving this issue.'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // 🕓 Default Fallback
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        <View style={styles.illustrationContainer}>
          <Icon name="timelapse-outline" size={64} color={COLORS.primary} />
          <Text style={styles.title}>Profile Under Review</Text>
          <Text style={styles.description}>
            Your documents are verified. We're finalizing your profile review, and you'll be notified within 24–48 hours.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileStatus;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 20,
  },
  statusContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.secondary,
    borderRadius: 10,
    marginVertical: 12,
  },
  illustrationContainer: {
    alignItems: 'center',
    padding: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginVertical: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 12,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.background,
    textAlign: 'center',
  },
});
