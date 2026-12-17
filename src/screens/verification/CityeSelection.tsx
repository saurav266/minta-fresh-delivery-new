import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StatusBar,
  Platform,
  FlatList,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RootStackParamList } from '../../types/type';
import { COLORS } from '../../themes/theme';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';
import {
  useCities,
  useAreasByCity,
  updateWorkLocationApi,
  type City,
  type Area,
} from '../../api/hooks/useWorkLocation';
import { useQueryClient } from '@tanstack/react-query';

const CitySelection = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { deliveryId } = useAuth();
  const { data: currentDelivery, refetch } = useDeliveryPartner(deliveryId as string);
  const queryClient = useQueryClient();

  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedArea, setSelectedArea] = useState<Area | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Fetch cities
const {
  data: citiesData,
  isLoading: citiesLoading,
  isError: citiesError,
  error: citiesErrorDetails,
} = useCities();

console.log('CITY API RESPONSE:', citiesData);
console.log('CITY API ERROR:', citiesErrorDetails);
  const cities = citiesData?.data ?? [];

  // Fetch areas when city is selected
  const { data: areasData, isLoading: areasLoading } = useAreasByCity(
    selectedCity ? selectedCity.id : null,
  );
  const areas = areasData?.data ?? [];

  // 1. Persist City Selection
  useEffect(() => {
    if (cities.length > 0 && currentDelivery?.data.workLocation?.cityId && !selectedCity) {
      const cityId = currentDelivery.data.workLocation.cityId;
      const foundCity = cities.find((c: City) => c.id.toString() === cityId.toString());
      if (foundCity) {
        setSelectedCity(foundCity);
      }
    }
  }, [cities, currentDelivery?.data.workLocation?.cityId]);

  // 2. Persist Area Selection
  useEffect(() => {
    if (areas.length > 0 && currentDelivery?.data.workLocation?.areaId && !selectedArea) {
      const areaId = currentDelivery.data.workLocation.areaId;
      const foundArea = areas.find((a: Area) => a.id.toString() === areaId.toString());
      if (foundArea) {
        setSelectedArea(foundArea);
      }
    }
  }, [areas, currentDelivery?.data.workLocation?.areaId]);

  // Reset area when city changes manually (if it doesn't match the current stored work location)
  useEffect(() => {
    if (selectedCity && selectedArea && selectedArea.cityId !== selectedCity.id) {
       setSelectedArea(null);
    }
  }, [selectedCity?.id]);

  const handleNext = async () => {
    if (!selectedCity || !selectedArea) {
      Alert.alert('Selection Required', 'Please select both a city and an area to continue.');
      return;
    }

    try {
      setSubmitting(true);

      const response = await updateWorkLocationApi(selectedCity.id, selectedArea.id);

      if (response.success) {
        // Invalidate both caches
        queryClient.invalidateQueries({ queryKey: ['work-location'] });
        refetch();
        if (currentDelivery?.data.status !== 'APPROVED') {
          navigation.navigate('PersonalDetails');
        } else {
          navigation.goBack();
        }
      } else {
        Alert.alert('Update Failed', response.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('❌ Error in handleNext:', error);
      Alert.alert('Error', 'Failed to update work location. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const isButtonDisabled = !selectedCity || !selectedArea || submitting;

  const renderCityItem = ({ item }: { item: City }) => {
    const isSelected = selectedCity?.id === item.id;
    return (
      <TouchableOpacity
        style={[styles.selectionItem, isSelected && styles.selectionItemActive]}
        onPress={() => setSelectedCity(item)}
        activeOpacity={0.7}
      >
        <View style={[styles.radioOuter, isSelected && styles.radioOuterActive]}>
          {isSelected && <View style={styles.radioInner} />}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.selectionItemText, isSelected && styles.selectionItemTextActive]}>
            {item.name}
          </Text>
          {item.state && (
            <Text style={styles.selectionItemSub}>{item.state}, {item.country}</Text>
          )}
        </View>
        {isSelected && <Icon name="check-circle" size={22} color={COLORS.primary} />}
      </TouchableOpacity>
    );
  };

  const renderAreaItem = ({ item }: { item: Area }) => {
    const isSelected = selectedArea?.id === item.id;
    return (
      <TouchableOpacity
        style={[styles.selectionItem, isSelected && styles.selectionItemActive]}
        onPress={() => setSelectedArea(item)}
        activeOpacity={0.7}
      >
        <View style={[styles.radioOuter, isSelected && styles.radioOuterActive]}>
          {isSelected && <View style={styles.radioInner} />}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.selectionItemText, isSelected && styles.selectionItemTextActive]}>
            {item.name}
          </Text>
        </View>
        {isSelected && <Icon name="check-circle" size={22} color={COLORS.primary} />}
      </TouchableOpacity>
    );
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
              <Text style={styles.headerTitle}>Work Location</Text>
              <View style={{ width: 40 }} />
            </View>

            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>Where are you{'\n'}delivering today?</Text>
              <Text style={styles.bannerSubtitle}>Select your city and work area.</Text>
            </View>
          </SafeAreaView>

          {/* Decorative giant icon in background */}
          <Icon name="map-marker" size={180} color={COLORS.white} style={styles.bgIcon} />
        </View>

        {/* 2. MAIN CONTENT AREA */}
        <ScrollView
          style={styles.contentContainer}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Step 1: City Selection */}
          <View style={styles.floatingCard}>
            <View style={styles.cardHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepBadgeText}>Step 1</Text>
              </View>
              <Text style={styles.cardLabel}>SELECT YOUR CITY</Text>
            </View>

            {citiesLoading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading cities...</Text>
              </View>
            ) : cities.length === 0 ? (
              <Text style={styles.emptyText}>No cities available at the moment.</Text>
            ) : (
              <FlatList
                data={cities}
                renderItem={renderCityItem}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
              />
            )}
          </View>

          {/* Step 2: Area Selection (visible only after city is selected) */}
          {selectedCity && (
            <View style={[styles.floatingCard, { marginTop: 20 }]}>
              <View style={styles.cardHeader}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>Step 2</Text>
                </View>
                <Text style={styles.cardLabel}>SELECT YOUR AREA</Text>
              </View>

              {areasLoading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color={COLORS.primary} />
                  <Text style={styles.loadingText}>Loading areas...</Text>
                </View>
              ) : areas.length === 0 ? (
                <Text style={styles.emptyText}>No areas available for {selectedCity.name}.</Text>
              ) : (
                <FlatList
                  data={areas}
                  renderItem={renderAreaItem}
                  keyExtractor={(item) => item.id.toString()}
                  scrollEnabled={false}
                />
              )}
            </View>
          )}

          {/* Info Section */}
          <View style={styles.infoSection}>
            <Icon name="information-outline" size={20} color={COLORS.textSecondary} />
            <Text style={styles.infoText}>
              We are expanding rapidly. New cities and areas will be added to the network soon.
            </Text>
          </View>
        </ScrollView>

        {/* 3. BOTTOM ACTION BAR */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[styles.mainButton, isButtonDisabled && { opacity: 0.5 }]}
            onPress={handleNext}
            disabled={isButtonDisabled}
            activeOpacity={0.9}
          >
            {submitting ? (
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
    paddingBottom: 60,
    borderBottomRightRadius: 60,
    paddingHorizontal: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  bgIcon: {
    position: 'absolute',
    right: -40,
    bottom: -20,
    opacity: 0.15,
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
    marginTop: 30,
  },
  bannerTitle: {
    fontSize: 28,
    color: COLORS.white,
    fontWeight: '800',
    lineHeight: 36,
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
    marginTop: -40,
  },

  /* Card Style */
  floatingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  stepBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  stepBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  cardLabel: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: '700',
    letterSpacing: 1,
  },

  /* Selection Items */
  selectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 8,
    backgroundColor: '#F8F8FA',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  selectionItemActive: {
    backgroundColor: '#F3E8FF',
    borderColor: COLORS.primary,
  },
  selectionItemText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  selectionItemTextActive: {
    color: COLORS.primary,
  },
  selectionItemSub: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },

  /* Radio Button */
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.muted,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioOuterActive: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },

  /* Loading */
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    gap: 10,
  },
  loadingText: {
    color: COLORS.muted,
    fontSize: 14,
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 20,
  },

  /* Info */
  infoSection: {
    flexDirection: 'row',
    marginTop: 24,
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