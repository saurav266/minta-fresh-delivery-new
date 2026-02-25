import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { AppNavigation, RootStackParamList } from '../../types/type';
import { updateDeliveryPartner } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 280; // Increased slightly to accommodate back button comfortably
const THEME_COLOR = '#8719C6';
const LIGHT_THEME_COLOR = '#F3E8F9';

type VehicleType = 'BIKE' | 'CAR' | 'EV' | 'CYCLE';

const VehicleSelection = ({ navigation }: AppNavigation) => {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null);
  const [loading, setLoading] = useState(false);
  const { deliveryId } = useAuth();
  const { data: currentDelivery, isLoading: fetchLoading, refetch } = useDeliveryPartner(deliveryId as string);
  const insets = useSafeAreaInsets();

  const vehicleOptions: { type: VehicleType; title: string; icon: string; subtitle: string }[] = [
    { type: 'BIKE', title: 'Motorbike', icon: 'motorbike', subtitle: 'Standard two-wheeler' },
    // { type: 'CAR', title: 'Car', icon: 'car', subtitle: 'Four-wheeler delivery' },
    { type: 'EV', title: 'Electric', icon: 'car-electric', subtitle: 'Eco-friendly vehicle' },
    { type: 'CYCLE', title: 'Bicycle', icon: 'bicycle', subtitle: 'For short distances' },
  ];

  useEffect(() => {
    if (currentDelivery) {
      setSelectedVehicle(currentDelivery.data.vehicleType || null);
    }
  }, [currentDelivery]);

  const handleSelectVehicle = (type: VehicleType) => {
    setSelectedVehicle(type);
  };

  const handleNext = async () => {
    console.log('Selected Vehicle:', selectedVehicle);
    if (!selectedVehicle) return;
    setLoading(true);
    try {
      const payload: any = { vehicleType: selectedVehicle };
      if (currentDelivery?.data?.status === 'VEHICLE_CHOOSE_NOT_DONE') {
        payload.status = 'DELIVERY_BAG_NOT_PURCHASED';
      }

      await updateDeliveryPartner(deliveryId!, payload);
      refetch();
      if (currentDelivery?.data?.status === 'VEHICLE_CHOOSE_NOT_DONE') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'DeliveryBagPurchase' }],
        });
      } else {
        navigation.goBack();
      }
    } catch (error) {
      console.error('❌ Error in handleNext:', error);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={THEME_COLOR} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* --- Header Background --- */}
      <View style={[styles.headerBackground, { height: HEADER_HEIGHT }]}>
        <SafeAreaView edges={['top']} style={styles.headerContent}>

          {/* Back Button Row */}
          <View style={styles.topNav}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
              activeOpacity={0.7}
            >
              <Icon name="arrow-left" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>

          {/* Header Texts & Icon */}
          <View style={styles.headerBody}>
            <View style={styles.headerTexts}>
              <Text style={styles.headerTitle}>Select Vehicle</Text>
              <Text style={styles.headerSubtitle}>Choose how you will deliver orders</Text>
            </View>
            <View style={styles.headerIconContainer}>
              <Icon name="steering" size={48} color="rgba(255,255,255,0.2)" />
            </View>
          </View>

        </SafeAreaView>
      </View>

      {/* --- Content Sheet --- */}
      <View style={styles.contentSheetContainer}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.gridContainer}>
            {vehicleOptions.map((option) => {
              const isSelected = selectedVehicle === option.type;
              return (
                <TouchableOpacity
                  key={option.type}
                  style={[
                    styles.card,
                    isSelected && styles.cardSelected
                  ]}
                  onPress={() => handleSelectVehicle(option.type)}
                  activeOpacity={0.9}
                >
                  <View style={styles.cardHeader}>
                    <View style={[
                      styles.iconBox,
                      isSelected && { backgroundColor: THEME_COLOR }
                    ]}>
                      <Icon
                        name={option.icon}
                        size={24}
                        color={isSelected ? '#FFF' : THEME_COLOR}
                      />
                    </View>

                    <View style={[
                      styles.radioCircle,
                      isSelected && styles.radioCircleSelected
                    ]}>
                      {isSelected && <View style={styles.radioDot} />}
                    </View>
                  </View>

                  <Text style={styles.cardTitle}>{option.title}</Text>
                  <Text style={styles.cardSubtitle}>{option.subtitle}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        {/* --- Footer --- */}
        <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
          <TouchableOpacity
            style={[
              styles.nextButton,
              (!selectedVehicle || loading) && styles.buttonDisabled,
            ]}
            onPress={handleNext}
            disabled={!selectedVehicle || loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" size="small" />
            ) : (
              <>
                <Text style={styles.nextText}>Continue</Text>
                <Icon name="arrow-right" size={20} color="#FFF" style={{ marginLeft: 8 }} />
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

  // --- Header Styling ---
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

  // Back Button Styles
  topNav: {
    marginTop: 10,
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)', // Glass effect
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Header Content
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
    transform: [{ rotate: '-10deg' }] // Added slight tilt for style
  },

  // --- Content Sheet ---
  contentSheetContainer: {
    flex: 1,
    marginTop: HEADER_HEIGHT - 60, // Pulls the sheet up over the header
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  // --- Cards ---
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

  // --- Radio ---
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

  // --- Footer ---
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