
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  ScrollView,
  ToastAndroid,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppNavigation } from '../../types/type';
import commonIdentityApi from '../../api/commonIdentityApi';

const HEADER_HEIGHT = 280;
const THEME_COLOR = '#8719C6';
const LIGHT_THEME_COLOR = '#F3E8F9';

type VehicleType = 'BIKE' | 'CAR' | 'EV' | 'CYCLE';

type OnboardingProfile = {
  vehicleType: VehicleType | null;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'BLOCKED';
};

const vehicleOptions: {
  type: VehicleType;
  title: string;
  icon: string;
  subtitle: string;
}[] = [
  {
    type: 'BIKE',
    title: 'Motorbike',
    icon: 'motorbike',
    subtitle: 'Standard two-wheeler',
  },
  // CAR option can be enabled whenever required.
  // {
  //   type: 'CAR',
  //   title: 'Car',
  //   icon: 'car',
  //   subtitle: 'Four-wheeler delivery',
  // },
  {
    type: 'EV',
    title: 'Electric',
    icon: 'car-electric',
    subtitle: 'Eco-friendly vehicle',
  },
  {
    type: 'CYCLE',
    title: 'Bicycle',
    icon: 'bicycle',
    subtitle: 'For short distances',
  },
];

const VehicleSelection = ({ navigation }: AppNavigation) => {
  const [selectedVehicle, setSelectedVehicle] =
    useState<VehicleType | null>(null);

  const [savedVehicle, setSavedVehicle] =
    useState<VehicleType | null>(null);

  const [applicationStatus, setApplicationStatus] =
    useState<OnboardingProfile['status'] | null>(null);

  const [fetchLoading, setFetchLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  const insets = useSafeAreaInsets();

  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      try {
        setFetchLoading(true);

        const response = await commonIdentityApi.get('/onboarding/me');
        const profile = response.data?.data;

        if (!profile) {
          throw new Error('Onboarding profile not found');
        }

        if (!isMounted) return;

        const vehicle = profile.vehicleType || null;

        setSelectedVehicle(vehicle);
        setSavedVehicle(vehicle);
        setApplicationStatus(profile.status);
      } catch (error: any) {
        console.log(
          'Vehicle profile fetch error:',
          error?.response?.data || error?.message,
        );

        if (isMounted) {
          ToastAndroid.show(
            error?.response?.data?.message ||
              'Unable to load vehicle details',
            ToastAndroid.LONG,
          );
        }
      } finally {
        if (isMounted) {
          setFetchLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSelectVehicle = (type: VehicleType) => {
    if (applicationStatus === 'APPROVED') {
      ToastAndroid.show(
        'Approved applications cannot be edited',
        ToastAndroid.SHORT,
      );
      return;
    }

    if (applicationStatus !== 'PENDING') {
      ToastAndroid.show(
        'Vehicle selection is not available for this application',
        ToastAndroid.SHORT,
      );
      return;
    }

    setSelectedVehicle(type);
  };

  const handleNext = async () => {
    if (!selectedVehicle) {
      ToastAndroid.show(
        'Please select a vehicle first',
        ToastAndroid.SHORT,
      );
      return;
    }

    if (applicationStatus === 'APPROVED') {
      navigation.goBack();
      return;
    }

    if (applicationStatus !== 'PENDING') {
      ToastAndroid.show(
        'Your application cannot be updated right now',
        ToastAndroid.SHORT,
      );
      return;
    }

    setLoading(true);

    try {
      const response = await commonIdentityApi.patch(
        '/onboarding/profile',
        {
          vehicleType: selectedVehicle,
        },
      );

      const updatedProfile = response.data?.data;

      setSavedVehicle(selectedVehicle);

      if (updatedProfile?.vehicleType) {
        setSelectedVehicle(updatedProfile.vehicleType);
      }

      ToastAndroid.show(
        'Vehicle details saved successfully',
        ToastAndroid.SHORT,
      );

      navigation.navigate('DeliveryBagPurchase');
    } catch (error: any) {
      console.log(
        'Vehicle update error:',
        error?.response?.data || error?.message,
      );

      ToastAndroid.show(
        error?.response?.data?.message ||
          'Unable to save vehicle details. Please try again.',
        ToastAndroid.LONG,
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={THEME_COLOR} />
        <Text style={styles.loadingText}>
          Loading vehicle details...
        </Text>
      </View>
    );
  }

  const isApproved = applicationStatus === 'APPROVED';
  const hasChanged = selectedVehicle !== savedVehicle;

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Header Background */}
      <View
        style={[
          styles.headerBackground,
          { height: HEADER_HEIGHT },
        ]}
      >
        <SafeAreaView edges={['top']} style={styles.headerContent}>
          <View style={styles.topNav}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
              activeOpacity={0.7}
            >
              <Icon name="arrow-left" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.headerBody}>
            <View style={styles.headerTexts}>
              <Text style={styles.headerTitle}>
                Select Vehicle
              </Text>

              <Text style={styles.headerSubtitle}>
                Choose how you will deliver orders
              </Text>
            </View>

            <View style={styles.headerIconContainer}>
              <Icon
                name="steering"
                size={48}
                color="rgba(255,255,255,0.2)"
              />
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* Content Sheet */}
      <View style={styles.contentSheetContainer}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {isApproved && (
            <View style={styles.infoBanner}>
              <Icon
                name="information-outline"
                size={20}
                color={THEME_COLOR}
              />
              <Text style={styles.infoBannerText}>
                Your application is approved. Vehicle details are
                read-only.
              </Text>
            </View>
          )}

          <View style={styles.gridContainer}>
            {vehicleOptions.map(option => {
              const isSelected =
                selectedVehicle === option.type;

              return (
                <TouchableOpacity
                  key={option.type}
                  style={[
                    styles.card,
                    isSelected && styles.cardSelected,
                    isApproved && styles.cardReadOnly,
                  ]}
                  onPress={() =>
                    handleSelectVehicle(option.type)
                  }
                  activeOpacity={isApproved ? 1 : 0.9}
                  disabled={isApproved || loading}
                >
                  <View style={styles.cardHeader}>
                    <View
                      style={[
                        styles.iconBox,
                        isSelected && {
                          backgroundColor: THEME_COLOR,
                        },
                      ]}
                    >
                      <Icon
                        name={option.icon}
                        size={24}
                        color={
                          isSelected ? '#FFF' : THEME_COLOR
                        }
                      />
                    </View>

                    <View
                      style={[
                        styles.radioCircle,
                        isSelected &&
                          styles.radioCircleSelected,
                      ]}
                    >
                      {isSelected && (
                        <View style={styles.radioDot} />
                      )}
                    </View>
                  </View>

                  <Text style={styles.cardTitle}>
                    {option.title}
                  </Text>

                  <Text style={styles.cardSubtitle}>
                    {option.subtitle}
                  </Text>

                  {isSelected && (
                    <Text style={styles.selectedLabel}>
                      Selected
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {selectedVehicle && (
            <View style={styles.selectionSummary}>
              <Icon
                name="check-circle"
                size={20}
                color="#16A34A"
              />
              <Text style={styles.selectionSummaryText}>
                Selected vehicle:{' '}
                {vehicleOptions.find(
                  item => item.type === selectedVehicle,
                )?.title}
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Footer */}
        <View
          style={[
            styles.footer,
            { paddingBottom: insets.bottom + 20 },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.nextButton,
              (!selectedVehicle ||
                loading ||
                (!hasChanged && !isApproved)) &&
                styles.buttonDisabled,
            ]}
            onPress={handleNext}
            disabled={
              !selectedVehicle ||
              loading ||
              (!hasChanged && !isApproved)
            }
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator
                color="#FFF"
                size="small"
              />
            ) : (
              <>
                <Text style={styles.nextText}>
                  {isApproved
                    ? 'Continue'
                    : hasChanged
                      ? 'Save & Continue'
                      : 'Continue'}
                </Text>

                <Icon
                  name="arrow-right"
                  size={20}
                  color="#FFF"
                  style={{ marginLeft: 8 }}
                />
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default VehicleSelection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#6B7280',
  },

  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: THEME_COLOR,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    zIndex: 0,
  },

  headerContent: {
    flex: 1,
    paddingHorizontal: 24,
  },

  topNav: {
    marginTop: 10,
    marginBottom: 20,
    alignItems: 'flex-start',
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  headerTexts: {
    flex: 1,
    paddingRight: 20,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },

  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 22,
  },

  headerIconContainer: {
    marginTop: 10,
    transform: [{ rotate: '-10deg' }],
  },

  contentSheetContainer: {
    flex: 1,
    marginTop: HEADER_HEIGHT - 60,
    backgroundColor: 'transparent',
    zIndex: 1,
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },

  cardSelected: {
    borderColor: THEME_COLOR,
    backgroundColor: '#ffffff',
  },

  cardReadOnly: {
    opacity: 0.9,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: LIGHT_THEME_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },

  cardSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 16,
  },

  selectedLabel: {
    marginTop: 10,
    color: THEME_COLOR,
    fontSize: 11,
    fontWeight: '700',
  },

  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  radioCircleSelected: {
    borderColor: THEME_COLOR,
  },

  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: THEME_COLOR,
  },

  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: LIGHT_THEME_COLOR,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },

  infoBannerText: {
    flex: 1,
    color: '#5B21B6',
    fontSize: 12,
    lineHeight: 18,
  },

  selectionSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    padding: 12,
    marginTop: 4,
  },

  selectionSummaryText: {
    marginLeft: 8,
    color: '#166534',
    fontSize: 13,
    fontWeight: '600',
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },

  nextButton: {
    backgroundColor: THEME_COLOR,
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: THEME_COLOR,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  buttonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },

  nextText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});
