import React, { useCallback, useEffect, useState } from 'react';
import {
  Linking,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Loader from '../../components/ui/Loader';
import { useAuth } from '../../context/AuthContext';
import { getDeliveryById } from '../../services/delivery.service';
import { COLORS } from '../../themes/theme';
import { DeliveryPartner } from '../../types/delivery.types';
import { AppNavigation } from '../../types/type';

const { width } = Dimensions.get('window');

// UI Colors to match the reference design
const UI_COLORS = {
  pendingBg: '#F3E8FF', // Light purple circle
  pendingIcon: '#9333EA', // Purple icon
  pendingPill: '#F3E8FF',
  pendingPillText: '#9333EA',
  rejectedBg: '#FEE2E2', // Light red circle
  rejectedIcon: '#EF4444', // Red icon
  blockedBg: '#FEE2E2',
  blockedIcon: '#DC2626',
  newBg: '#EFF6FF', // Light Blue
  newIcon: COLORS.primary,
  textMain: '#111827',
  textSub: '#6B7280',
};

const ProfileStatus = ({ navigation }: AppNavigation) => {
  const { deliveryId, setAuthStatus } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [deliveryDetails, setDeliveryDetails] = useState<DeliveryPartner | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔄 Fetch delivery details
  const fetchDeliveryDetailsById = async () => {
    try {
      setLoading(true);
      const response = await getDeliveryById(deliveryId!);
      console.log("response", response.data)
      setDeliveryDetails(response.data);
    } catch (error) {
      console.error('Error fetching delivery details:', error);
    } finally {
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

  // 🧠 Navigation logic (Unchanged)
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
      case 'DELIVERY_BAG_NOT_PURCHASED':
        navigation.reset({ index: 0, routes: [{ name: 'DeliveryBagPurchase' }] });
        break;
      case 'ADDRESS_NOT_FILLED':
        navigation.reset({ index: 0, routes: [{ name: 'AddAddress' }] });
        break;
      case 'APPROVED':
        setAuthStatus(true);
        navigation.reset({ index: 0, routes: [{ name: 'BottomTab' }] });
        break;
      case 'REJECTED':
        // setAuthStatus(false); // Commented out to allow viewing the Rejected UI
        break;
      default:
        break;
    }
  }, [deliveryDetails?.status]);

  // Handle contact support (Added based on reference UI)
  const handleContactSupport = async () => {
    const supportEmail = 'support@nanobanana.com';
    const subject = 'Delivery Partner Support Request';
    const body = `Hi, my ID is: ${deliveryId}. I need assistance with my profile status.`;
    const url = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    }
  };

  // 🌀 Loading screen
  if (loading || !deliveryDetails) {
    return <Loader />;
  }

  // --- RENDER HELPERS ---

  const Header = ({ title }: { title?: string }) => (
    <View style={styles.header}>
      {/* Placeholder for left spacing or back button if needed */}
      <View style={{ width: 40 }} />
      {title && <Text style={styles.headerTitle}>{title}</Text>}
      <View style={{ width: 40 }} />
    </View>
  );

  const ActionItem = ({ icon, title, onPress }: { icon: string, title: string, onPress: () => void }) => (
    <TouchableOpacity style={styles.actionRow} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.actionIconBox}>
        <Icon name={icon} size={22} color="#64748B" />
      </View>
      <Text style={styles.actionText}>{title}</Text>
      <Icon name="chevron-right" size={24} color="#CBD5E1" />
    </TouchableOpacity>
  );

  // ==========================================
  // 1. NEW USER VIEW
  // ==========================================
  if (deliveryDetails.status === 'NEW') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
        <Header title="Welcome" />

        <ScrollView contentContainerStyle={styles.centerContent} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>

          <View style={[styles.pendingCircleOuter, { shadowColor: COLORS.primary }]}>
            <View style={[styles.pendingCircleInner, { backgroundColor: '#EFF6FF' }]}>
              <Icon name="rocket-launch" size={42} color={COLORS.primary} />
            </View>
          </View>

          <Text style={styles.statusTitle}>Welcome to the Team!</Text>
          <Text style={styles.statusSub}>
            You're one step away from becoming a delivery partner. Let's begin your setup!
          </Text>

          <View style={{ width: '100%', marginTop: 32 }}>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => navigation.navigate('CitySelection')}
            >
              <Text style={styles.primaryBtnText}>Start Setup</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ==========================================
  // 2. PENDING VIEW
  // ==========================================
  if (deliveryDetails.status === 'PENDING') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
        <Header />

        <ScrollView contentContainerStyle={styles.centerContent} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>

          {/* Nested Circles to create the Glow/Ring effect */}
          <View style={styles.pendingCircleOuter}>
            <View style={styles.pendingCircleInner}>
              <Icon name="clock-time-four" size={42} color={UI_COLORS.pendingIcon} />
            </View>
          </View>

          <View style={styles.pendingPill}>
            <Text style={styles.pendingPillText}>Pending Review</Text>
          </View>

          <Text style={styles.statusTitle}>Your profile is under review</Text>
          <Text style={styles.statusSub}>
            We are verifying your details. This usually takes 24 to 48 hours.
          </Text>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.secondaryActionBtn} onPress={onRefresh}>
            <Text style={styles.secondaryActionText}>Check Status Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ==========================================
  // 3. REJECTED VIEW
  // ==========================================
  if (deliveryDetails.status === 'REJECTED') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
        <Header title="Verification Status" />

        <ScrollView contentContainerStyle={styles.scrollContent} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>

          <View style={styles.centerAlign}>
            <View style={styles.rejectedCircle}>
              <Icon name="shield-remove" size={40} color="#FFF" />
            </View>
            <Text style={styles.statusTitle}>Application Rejected</Text>
            <Text style={styles.statusSub}>
              Your application could not be verified. Please see the reason below.
            </Text>
          </View>

          {/* Reason Box */}
          <View style={styles.reasonBoxRejected}>
            <Text style={styles.reasonTitleRed}>REASON FOR REJECTION</Text>
            <Text style={styles.reasonText}>
              {deliveryDetails.blockReason || 'Some documents were unclear or invalid. Please update your details and submit again.'}
            </Text>
          </View>

          {/* Action List - Showing user where they can go to fix things */}
          <View style={styles.actionList}>
            <ActionItem
              icon="account-edit"
              title="Update Personal Details"
              onPress={() => navigation.navigate('PersonalDetails')}
            />
            <ActionItem
              icon="file-document-edit"
              title="Update Documents"
              onPress={() => navigation.navigate('Documents')}
            />
            <ActionItem
              icon="motorbike"
              title="Update Vehicle Info"
              onPress={() => navigation.navigate('VehicleSelection')}
            />
            <ActionItem
              icon="shopping"
              title="Purchase Delivery Bag"
              onPress={() => navigation.navigate('DeliveryBagPurchase')}
            />
          </View>

        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.primaryBtn} onPress={handleContactSupport}>
            <Icon name="face-agent" size={20} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={styles.primaryBtnText}>Contact Support</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ==========================================
  // 4. BLOCKED VIEW
  // ==========================================
  if (deliveryDetails.status === 'BLOCKED') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
        <Header title="Account Status" />

        <ScrollView contentContainerStyle={styles.centerContent} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>

          <View style={styles.blockedCircle}>
            <Icon name="block-helper" size={48} color="#FFF" />
          </View>

          <Text style={styles.statusTitle}>Account Blocked</Text>
          <Text style={styles.statusSub}>
            Your account has been temporarily blocked due to a violation of our policies.
          </Text>

          {/* Reason Box Blocked */}
          <View style={styles.reasonBoxBlocked}>
            <View style={styles.reasonHeaderRow}>
              <Icon name="alert-circle" size={24} color="#DC2626" />
              <Text style={styles.reasonTitleBlocked}>Reason for Block</Text>
            </View>
            <Text style={styles.reasonTextGray}>
              {deliveryDetails.blockReason || 'Please contact our support team to resolve this issue.'}
            </Text>
          </View>

        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.primaryBtn} onPress={handleContactSupport}>
            <Icon name="face-agent" size={20} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={styles.primaryBtnText}>Contact Support</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ==========================================
  // 5. DEFAULT / FINALIZING VIEW
  // ==========================================
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <Header />

      <ScrollView contentContainerStyle={styles.centerContent} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>

        <View style={[styles.pendingCircleOuter, { shadowColor: COLORS.primary }]}>
          <View style={[styles.pendingCircleInner, { backgroundColor: '#E0F2F1' }]}>
            <Icon name="clipboard-check" size={42} color={COLORS.primary} />
          </View>
        </View>

        <Text style={styles.statusTitle}>Finalizing Profile</Text>
        <Text style={styles.statusSub}>
          Your documents are verified! We are just wrapping up the final checks.
        </Text>

        <View style={{ width: '100%', marginTop: 32 }}>
          <TouchableOpacity
            style={styles.secondaryActionBtn}
            onPress={onRefresh}
          >
            <Text style={styles.secondaryActionText}>Refresh Status</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileStatus;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 140,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  centerAlign: {
    alignItems: 'center',
    marginTop: 20,
  },

  // --- Text Styles ---
  statusTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 12,
    marginTop: 24,
    lineHeight: 34,
  },
  statusSub: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    maxWidth: '85%',
    fontWeight: '600',
    marginTop: 8,
  },

  // --- Icons & Circles ---
  pendingCircleOuter: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#9333EA',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },
  pendingCircleInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  pendingPill: {
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 100,
    marginBottom: 8,
  },
  pendingPillText: {
    color: '#9333EA',
    fontWeight: '700',
    fontSize: 14,
  },

  rejectedCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 6,
    borderColor: '#FEE2E2',
  },

  blockedCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 8,
    borderColor: '#FEE2E2',
  },

  // --- Boxes ---
  reasonBoxRejected: {
    backgroundColor: '#FFF1F2',
    width: '100%',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#FECDD3',
  },
  reasonTitleRed: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  reasonText: {
    color: '#1F2937',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },

  reasonBoxBlocked: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    marginTop: 10,
  },
  reasonHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  reasonTitleBlocked: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
    marginLeft: 10,
  },
  reasonTextGray: {
    color: '#6B7280',
    fontSize: 14,
    lineHeight: 22,
  },

  // --- Actions List ---
  actionList: {
    width: '100%',
    gap: 12,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  actionIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },

  // --- Footer / Button ---
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    height: 56,
    width: '100%',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryActionBtn: {
    marginTop: 12,
    height: 56,
    width: '100%',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  secondaryActionText: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '600',
  },
});