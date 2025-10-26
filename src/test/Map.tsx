import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    PermissionsAndroid,
    Platform,
    Text,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../themes/theme';

const MapScreen = () => {
    const mapRef = useRef<MapView>(null);
    const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(
        null
    );
    const [loading, setLoading] = useState(true);

    // 🌍 Default region (fallback)
    const defaultRegion = {
        latitude: 23.374006327619544,
        longitude: 85.28834426881085,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
    };

    // 🧠 Request location permission
    const requestLocationPermission = async () => {
        try {
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } else {
                return true;
            }
        } catch (err) {
            console.warn(err);
            return false;
        }
    };

    // 📍 Fetch user’s current location
    const getCurrentLocation = async () => {
        const hasPermission = await requestLocationPermission();
        if (!hasPermission) {
            setLoading(false);
            return;
        }

        Geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                setLocation({ latitude, longitude });
                setLoading(false);

                // 🧭 Smoothly center map to user's position
                mapRef.current?.animateCamera({
                    center: { latitude, longitude },
                    zoom: 17,
                });
            },
            error => {
                console.error('Error getting location:', error);
                setLoading(false);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
        );
    };

    useEffect(() => {
        getCurrentLocation();
    }, []);

    // 🎯 Handle "Use Current Location" button press
    const handleTurnOnLocation = async () => {
        await getCurrentLocation();
    };

    return (
        <View style={styles.container}>
            {/* 🗺 Map */}
            <MapView
                ref={mapRef}
                provider={PROVIDER_GOOGLE}
                style={styles.map}
                showsUserLocation={true}
                showsMyLocationButton={false}
                initialRegion={defaultRegion}
                loadingEnabled={true}
            >
                {location && (
                    <Marker coordinate={location} title="Your Location">
                        <View style={styles.markerContainer}>
                            <View style={styles.markerDot} />
                        </View>
                    </Marker>
                )}
            </MapView>

            {/* 🎛 Floating Controls */}
            <View style={styles.controls}>
                <TouchableOpacity style={styles.locationButton} onPress={handleTurnOnLocation}>
                    <Icon name="crosshairs-gps" size={26} color={COLORS.background} />
                </TouchableOpacity>
            </View>

            {/* ⏳ Loading Overlay */}
            {loading && (
                <View style={styles.loadingOverlay}>
                    <View style={styles.loaderCircle}>
                        <Icon name="map-marker" size={32} color={COLORS.primary} />
                    </View>
                    <Text style={styles.loadingText}>Fetching your location...</Text>
                </View>
            )}
        </View>
    );
};

export default MapScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    map: {
        flex: 1,
    },
    controls: {
        position: 'absolute',
        bottom: 40,
        right: 20,
        flexDirection: 'column',
        alignItems: 'flex-end',
    },
    locationButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 30,
        padding: 12,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
    },
    markerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    markerDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.highlight,
        borderWidth: 2,
        borderColor: '#fff',
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loaderCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 3,
        borderColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    loadingText: {
        color: COLORS.textPrimary,
        fontSize: 16,
        fontWeight: '500',
    },
});
