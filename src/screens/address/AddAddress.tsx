import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
  FlatList,
  ActivityIndicator as RNActivityIndicator,
  Keyboard,
} from 'react-native';
import MapView, { Region } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import {
  checkLocationPermission,
  requestLocationPermission,
  turnOnLocation,
} from '../../utils/permissions/location';
import api from '../../api/api';
import { AxiosError } from 'axios';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../themes/theme';
import { updateDeliveryPartner } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';
import { AppNavigation } from '../../types/type';

const { height, width } = Dimensions.get('window');

const OLA_API_KEY = 'AbLgb9uuCk5EsknyN9nd1hol4dk85ehUH7izgU1e';

const initialRegion: Region = {
  latitude: 23.374006327619544,
  longitude: 85.28834426881085,
  latitudeDelta: 0.0001,
  longitudeDelta: 0.0020,
};

const userRegionDelta = {
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};

interface Prediction {
  description: string;
  place_id: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
}

interface PlaceDetails {
  name: string;
  formatted_address: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
}

function AddAddress({ navigation }: AppNavigation) {
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [completeAddress, setCompleteAddress] = useState('');
  const [addressState, setAddressState] = useState('');
  const [hasLocationPermission, setHasLocationPermission] =
    useState<boolean>(false);
  const [selectedCoords, setSelectedCoords] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [currentAddress, setCurrentAddress] = useState('');
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [mapHeight, setMapHeight] = useState(0);

  const [formSubmitting, setFormSubmitting] = useState(false);

  // Autocomplete states
  const [searchText, setSearchText] = useState('');
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const {deliveryId} = useAuth();

  const mapRef = useRef<MapView>(null);

  // Wrap Geolocation in a Promise for async/await usage
  const fetchCurrentLocation = () => {
    return new Promise<{ latitude: number; longitude: number }>((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          reject(error);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    });
  };

  const handleSearchPress = () => {
    setShowSearchModal(true);
  };
  const handleAddDetailsPress = () => {
    setShowBottomSheet(true);
  };
  const handleChangePress = () => {
    setShowBottomSheet(true);
  };
  const closeBottomSheet = () => {
    setShowBottomSheet(false);
  };
  const closeSearchModal = () => {
    setShowSearchModal(false);
    setSearchText('');
    setPredictions([]);
    setShowResults(false);
  };

  const handleLocationPermission = async () => {
    const granted = await requestLocationPermission();
    setHasLocationPermission(granted);
    if (granted) {
      try {
        const location = await fetchCurrentLocation();
        setSelectedCoords(location);
        const address = await getAddressFromCoords(
          location.latitude,
          location.longitude,
        );
        setCurrentAddress(address);
        mapRef.current?.animateToRegion(
          {
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: userRegionDelta.latitudeDelta,
            longitudeDelta: userRegionDelta.longitudeDelta,
          },
          1000,
        );
      } catch (error) {
        ToastAndroid.show('Could not fetch location', ToastAndroid.LONG);
      }
    }
  };

  const handleTurnOnLocation = async () => {
    try {
      setLoadingLocation(true);
      if (hasLocationPermission) {
        await turnOnLocation();
        // Small delay to allow GPS to stabilize
        await new Promise<void>((resolve) => setTimeout(resolve, 1000));
        const location = await fetchCurrentLocation();
        setSelectedCoords(location);
        const address = await getAddressFromCoords(
          location.latitude,
          location.longitude,
        );
        setCurrentAddress(address);
        mapRef.current?.animateToRegion(
          {
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: userRegionDelta.latitudeDelta,
            longitudeDelta: userRegionDelta.longitudeDelta,
          },
          1000,
        );
      } else {
        await handleLocationPermission();
      }
    } catch (error) {
      console.error(error);
      ToastAndroid.show('Could not fetch location', ToastAndroid.LONG);
    } finally {
      setLoadingLocation(false);
    }
  };

  // Get address from Ola Maps Reverse Geocoding
  const getAddressFromCoords = async (lat: number, lng: number): Promise<string> => {
    try {
      const response = await fetch(
        `https://api.olamaps.io/places/v1/reverse-geocode?latlng=${lat},${lng}&api_key=${OLA_API_KEY}`
      );
      const data = await response.json();
      if (data && data.status === 'ok' && data.results && data.results.length > 0) {
        return data.results[0].formatted_address || 'Unknown location';
      }
      return 'Unknown location';
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      return 'Unknown location';
    }
  };

  // Debounced search for autocomplete
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchText.length > 2) {
        searchPlaces(searchText);
      } else {
        setPredictions([]);
        setShowResults(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchText]);

  const searchPlaces = async (text: string) => {
    setLoadingSearch(true);
    try {
      const response = await fetch(
        `https://api.olamaps.io/places/v1/autocomplete?input=${encodeURIComponent(
          text,
        )}&api_key=${OLA_API_KEY}&language=en`,
      );
      const apiResponse = await response.json();
      const apiData = apiResponse.data || apiResponse;
      if (apiData && apiData.status === 'ok') {
        setPredictions(apiData.predictions);
        setShowResults(true);
      } else {
        console.error('Error:', apiData?.status || 'Unknown error');
        setPredictions([]);
        setShowResults(false);
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setPredictions([]);
      setShowResults(false);
    } finally {
      setLoadingSearch(false);
    }
  };

  const getPlaceDetails = async (placeId: string) => {
    try {
      const response = await fetch(
        `https://api.olamaps.io/places/v1/details?place_id=${placeId}&api_key=${OLA_API_KEY}`,
      );
      const apiResponse = await response.json();
      const apiData = apiResponse.data || apiResponse;
      if (apiData && apiData.status === 'ok') {
        const details: PlaceDetails = apiData.result;
        return details;
      } else {
        console.error('Details API error:', apiData?.status || 'Unknown error');
      }
    } catch (error) {
      console.error('Details fetch error:', error);
    }
    return null;
  };

  const handleSelectPlace = async (prediction: Prediction) => {
    setSearchText(prediction.structured_formatting.main_text);
    setShowResults(false);
    setPredictions([]);
    Keyboard.dismiss();
    setLoadingLocation(true);
    const details = await getPlaceDetails(prediction.place_id);
    if (details) {
      const newCoords = {
        latitude: details.geometry.location.lat,
        longitude: details.geometry.location.lng,
      };
      setSelectedCoords(newCoords);
      setCurrentAddress(details.formatted_address);
      mapRef.current?.animateToRegion(
        {
          latitude: newCoords.latitude,
          longitude: newCoords.longitude,
          latitudeDelta: userRegionDelta.latitudeDelta,
          longitudeDelta: userRegionDelta.longitudeDelta,
        },
        1000,
      );
    }
    setLoadingLocation(false);
    closeSearchModal();
  };

  // ✅ Check permission and enable location on mount
  useEffect(() => {
    const initLocationSetup = async () => {
      setLoadingLocation(true);
      try {
        const granted = await checkLocationPermission();
        setHasLocationPermission(granted ?? false);
        if (granted) {
          // turn on GPS if not enabled
          await turnOnLocation();
          // Small delay to allow GPS to stabilize
          await new Promise<void>((resolve) => setTimeout(resolve, 1000));
          const location = await fetchCurrentLocation();
          if (location) {
            setSelectedCoords(location);
            const address = await getAddressFromCoords(
              location.latitude,
              location.longitude,
            );
            setCurrentAddress(address);
            mapRef.current?.animateToRegion(
              {
                latitude: location.latitude,
                longitude: location.longitude,
                latitudeDelta: userRegionDelta.latitudeDelta,
                longitudeDelta: userRegionDelta.longitudeDelta,
              },
              1000,
            );
          } else {
            ToastAndroid.show('Could not fetch location', ToastAndroid.LONG);
          }
        } else {
          const newGranted = await requestLocationPermission();
          setHasLocationPermission(newGranted);
          if (newGranted) {
            await turnOnLocation();
            // Small delay to allow GPS to stabilize
            await new Promise<void>((resolve) => setTimeout(resolve, 1000));
            const location = await fetchCurrentLocation();
            if (location) {
              setSelectedCoords(location);
              const address = await getAddressFromCoords(
                location.latitude,
                location.longitude,
              );
              setCurrentAddress(address);
              mapRef.current?.animateToRegion(
                {
                  latitude: location.latitude,
                  longitude: location.longitude,
                  latitudeDelta: userRegionDelta.latitudeDelta,
                  longitudeDelta: userRegionDelta.longitudeDelta,
                },
                1000,
              );
            } else {
              ToastAndroid.show('Could not fetch location', ToastAndroid.LONG);
            }
          }
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingLocation(false);
      }
    };
    initLocationSetup();
  }, []); // ✅ run once on mount

  useEffect(() => {
    const updateAddress = async () => {
      if (selectedCoords) {
        const address = await getAddressFromCoords(
          selectedCoords.latitude,
          selectedCoords.longitude,
        );
        setCurrentAddress(address);
      }
    };
    updateAddress();
  }, [selectedCoords]);

  const onRegionChangeComplete = (region: Region) => {
    setSelectedCoords({
      latitude: region.latitude,
      longitude: region.longitude,
    });
  };

  // ✅ Check if all required fields are filled
  const isFormValid =
    completeAddress.trim().length > 0 &&
    addressState.trim().length > 0 &&
    currentAddress.trim().length > 0;

  const renderPrediction = ({ item }: { item: Prediction }) => (
    <TouchableOpacity
      style={styles.predictionItem}
      onPress={() => handleSelectPlace(item)}>
      <Text style={styles.mainText}>{item.structured_formatting.main_text}</Text>
      <Text style={styles.secondaryText}>
        {item.structured_formatting.secondary_text}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />
      {hasLocationPermission ? null : (
        <View
          style={{
            backgroundColor: COLORS.highlight,
            padding: 10,
            alignItems: 'center',
          }}>
          <Text style={{ color: COLORS.textPrimary, fontWeight: '500' }}>
            Location permission is required to use this feature.
          </Text>
        </View>
      )}
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Confirm Your location</Text>
        </View>
      </View>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TouchableOpacity style={styles.searchBar} onPress={handleSearchPress}>
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>
            Search for area, street name...
          </Text>
        </TouchableOpacity>
      </View>
      {/* Map Container with Fixed Marker */}
      <View
        style={{ flex: 1, position: 'relative' }}
        onLayout={event => setMapHeight(event.nativeEvent.layout.height)}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={initialRegion}
          onRegionChangeComplete={onRegionChangeComplete}
          showsUserLocation={true}
          showsMyLocationButton={true}
        />
        <View style={[styles.markerFixed, { top: mapHeight / 2 - 70 }]}>
          <Image
            source={require('../../assets/map/marker.png')}
            style={{ height: 100, width: 40 }}
          />
        </View>
        {/* Use Current Location Button - inside map container */}
        <View style={styles.currentLocationContainer}>
          <TouchableOpacity
            style={[
              styles.currentLocationButton,
              loadingLocation && styles.currentLocationButtonDisabled,
            ]}
            onPress={handleTurnOnLocation}
            disabled={loadingLocation}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.currentLocationText}>
              {loadingLocation ? 'Locating...' : 'Use current location'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* Delivery Address Info */}
      <View style={styles.deliveryInfo}>
        <Text style={styles.deliveryLabel}>DELIVERING YOUR ORDER TO</Text>
        <View style={styles.addressContainer}>
          <Text style={styles.locationPin}>📍</Text>
          <View style={styles.addressTextContainer}>
            <Text style={styles.addressTitle}>
              {currentAddress.split(',')[0] || 'Unknown'}
            </Text>
            <Text style={styles.addressSubtitle}>
              {currentAddress.split(',').slice(1).join(', ') || ''}
            </Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.changeText} onPress={handleChangePress}>
              CHANGE
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* Add More Details Button */}
      <TouchableOpacity
        style={styles.addDetailsButton}
        onPress={handleAddDetailsPress}>
        <Text style={styles.addDetailsText}>Add more address details</Text>
      </TouchableOpacity>

      {/* Bottom Sheet Modal */}
      <Modal
        visible={showBottomSheet}
        transparent={true}
        animationType="slide"
        onRequestClose={closeBottomSheet}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackground}
            onPress={closeBottomSheet}
          />
          <View style={styles.bottomSheet}>
            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={closeBottomSheet}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
            <ScrollView
              style={styles.bottomSheetContent}
              showsVerticalScrollIndicator={false}>
              <Text style={styles.bottomSheetTitle}>
                Enter complete address
              </Text>
              {/* Current Location Display */}
              <View style={styles.currentAddressSection}>
                <View style={styles.currentAddressContainer}>
                  <Text style={styles.currentAddress}>{currentAddress}</Text>
                  <TouchableOpacity
                    style={styles.changeButton}
                    onPress={handleChangePress}>
                    <Text style={styles.changeButtonText}>Change</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.mapPinNote}>
                  Updated based on your exact map pin
                </Text>
              </View>
              {/* Form Fields */}
              <View style={styles.formSection}>
                <TextInput
                  style={styles.textInput}
                  placeholder="Complete Address *"
                  value={completeAddress}
                  onChangeText={setCompleteAddress}
                  placeholderTextColor={COLORS.muted}
                  multiline
                />
                <TextInput
                  style={styles.textInput}
                  placeholder="State *"
                  value={addressState}
                  onChangeText={setAddressState}
                  placeholderTextColor={COLORS.muted}
                />
              </View>
              {/* Confirm Button */}
              <TouchableOpacity
                style={[
                  styles.confirmButton,
                  !isFormValid && styles.confirmButtonDisabled,
                  formSubmitting && styles.confirmButtonSubmitting,
                ]}
                disabled={!isFormValid}
                onPress={async () => {
                  setFormSubmitting(true);
                  try {
                    await updateDeliveryPartner(
                      deliveryId || '2',
                      {
                        completeAddress,
                        mainAddress: currentAddress,
                        state: addressState,
                        longitude: selectedCoords?.longitude,
                        latitude: selectedCoords?.latitude,
                        status: "PENDING"
                      })
                  } catch (error) {
                    console.log(error);
                  } finally {
                    setFormSubmitting(false);
                    closeBottomSheet();
                    navigation.reset({ index: 0, routes: [{ name: 'ProfileStatus' }] });
                  }
                }}>
                <Text
                  style={[
                    styles.confirmButtonText,
                    !isFormValid && styles.confirmButtonTextDisabled,
                    formSubmitting && styles.confirmButtonTextSubmitting,
                  ]}>
                  {formSubmitting ? 'Submitting...' : 'Confirm Address'}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Google Places Search Modal - Now Ola Maps */}
      <Modal
        visible={showSearchModal}
        transparent={true}
        animationType="slide"
        onRequestClose={closeSearchModal}>
        <View style={styles.searchModalOverlay}>
          <SafeAreaView style={styles.searchModalContainer}>
            {/* Header */}
            <View style={styles.searchModalHeader}>
              <TouchableOpacity
                style={styles.searchModalBackButton}
                onPress={closeSearchModal}>
                <Text style={styles.backArrow}>←</Text>
              </TouchableOpacity>
              <Text style={styles.searchModalTitle}>Search Location</Text>
            </View>
            {/* Search Input */}
            <View style={styles.searchModalInputContainer}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchModalInput}
                placeholder="Search for area, street name..."
                placeholderTextColor={COLORS.muted}
                value={searchText}
                onChangeText={setSearchText}
                autoFocus
                autoCapitalize="none"
                autoCorrect={false}
              />
              {loadingSearch && (
                <RNActivityIndicator
                  style={styles.searchLoader}
                  size="small"
                  color={COLORS.primary}
                />
              )}
            </View>
            {/* Location Not Enabled Notice */}
            {!hasLocationPermission && (
              <View style={styles.locationNoticeContainer}>
                <View style={styles.locationNotice}>
                  <Text style={styles.locationIcon}>📍</Text>
                  <View style={styles.locationNoticeTextContainer}>
                    <Text style={styles.locationNoticeTitle}>
                      Device location not enabled
                    </Text>
                    <Text style={styles.locationNoticeSubtitle}>
                      Tap here to enable your device location for a better
                      experience
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.enableButton}
                    onPress={handleTurnOnLocation}>
                    <Text style={styles.enableButtonText}>Enable</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            {/* Search Results */}
            {showResults && predictions.length > 0 && (
              <FlatList
                data={predictions}
                keyExtractor={item => item.place_id}
                renderItem={renderPrediction}
                style={styles.resultsList}
                keyboardShouldPersistTaps="handled"
              />
            )}
            {/* No Results */}
            {showResults && predictions.length === 0 && !loadingSearch && (
              <View style={styles.noResults}>
                <Text style={styles.noResultsText}>No locations found</Text>
              </View>
            )}
            {/* Ola Maps Attribution */}
            <View style={styles.attribution}>
              <Text style={styles.poweredByText}>powered by </Text>
              <Text style={styles.olaText}>Ola Maps</Text>
            </View>
          </SafeAreaView>
        </View>
      </Modal>
      {loadingLocation && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <RNActivityIndicator size="large" color={COLORS.primary} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    marginRight: 16,
  },
  backArrow: {
    fontSize: 24,
    color: COLORS.textPrimary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  searchIcon: {
    marginRight: 12,
    fontSize: 16,
  },
  searchPlaceholder: {
    color: COLORS.muted,
    fontSize: 16,
  },
  map: {
    flex: 1,
  },
  markerFixed: {
    position: 'absolute',
    left: width / 2 - 20,
  },
  currentLocationContainer: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  currentLocationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  currentLocationButtonDisabled: {
    opacity: 0.6,
  },
  locationIcon: {
    marginRight: 8,
  },
  currentLocationText: {
    color: COLORS.primary,
    fontWeight: '800',
  },
  deliveryInfo: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  deliveryLabel: {
    fontSize: 12,
    color: COLORS.accent,
    fontWeight: '600',
    marginBottom: 12,
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationPin: {
    fontSize: 16,
    marginRight: 12,
  },
  addressTextContainer: {
    flex: 1,
    width: '70%',
    marginRight: 8,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  addressSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  changeText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  addDetailsButton: {
    backgroundColor: COLORS.primary,
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  addDetailsText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalBackground: {
    flex: 1,
  },
  bottomSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.9,
    paddingTop: 16,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: COLORS.muted,
  },
  bottomSheetContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  bottomSheetTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 24,
    marginTop: 8,
  },
  receiverSection: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    color: COLORS.muted,
    marginBottom: 12,
  },
  receiverDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  phoneIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  receiverText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  chevron: {
    fontSize: 18,
    color: '#ccc',
  },
  tagSection: {
    marginBottom: 24,
  },
  tagContainer: {
    flexDirection: 'row',
    paddingVertical: 4,
  },
  tagButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: COLORS.white,
    marginRight: 12, // ✅ add spacing between tags
  },
  tagButtonSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.secondary,
  },
  tagText: {
    fontSize: 14,
    color: COLORS.muted,
  },
  tagTextSelected: {
    color: COLORS.primary,
  },
  currentAddressSection: {
    marginBottom: 24,
  },
  currentAddressContainer: {
    backgroundColor: COLORS.secondary,
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  currentAddress: {
    fontSize: 16,
    color: COLORS.textSecondary,
    flex: 1,
  },
  changeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(135,25,198,0.1)',
    borderRadius: 20,
  },
  changeButtonText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  mapPinNote: {
    fontSize: 12,
    color: COLORS.muted,
  },
  formSection: {
    marginBottom: 32,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 16,
    minHeight: 50,
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 32,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },

  confirmButtonSubmitting: {
    backgroundColor: 'rgba(135,25,198,0.6)',
    paddingVertical: 16,
  },
  confirmButtonDisabled: {
    backgroundColor: 'rgba(135,25,198,0.3)',
  },

  confirmButtonTextDisabled: {
    color: COLORS.white,
    opacity: 0.6,
  },
  confirmButtonTextSubmitting: {
    opacity: 0.8,
  },

  // Search Modal Styles
  searchModalOverlay: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  searchModalContainer: {
    flex: 1,
  },
  searchModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: COLORS.white,
  },
  searchModalBackButton: {
    marginRight: 16,
  },
  searchModalTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  searchModalInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchModalInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
    marginLeft: 8,
  },
  searchLoader: {
    marginLeft: 10,
  },
  locationNoticeContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
  },
  locationNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.highlight,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  locationNoticeTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  locationNoticeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 4,
  },
  locationNoticeSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  enableButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  enableButtonText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  resultsList: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  predictionItem: {
    padding: 15,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  mainText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  secondaryText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  noResults: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 16,
    color: COLORS.muted,
  },
  attribution: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  poweredByText: {
    fontSize: 12,
    color: COLORS.muted,
  },
  olaText: {
    fontSize: 12,
    color: '#00A870',
    fontWeight: '600',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  loadingBox: {
    paddingVertical: 20,
    paddingHorizontal: 30,
  },
  loadingText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
});
export default AddAddress;