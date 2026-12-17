import {
  Alert,
  Linking,
  PermissionsAndroid,
  Platform,
  ToastAndroid,
} from 'react-native';
import {
  isLocationEnabled,
  promptForEnableLocationIfNeeded,
} from 'react-native-android-location-enabler';
import Geolocation from '@react-native-community/geolocation';

/**
 * Check location permission
 */
export const checkLocationPermission = async (): Promise<boolean> => {
  try {
    const granted = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    return granted;
  } catch (err) {
    console.warn('Error checking location permission:', err);
    return false;
  }
};

/**
 * Request location permission
 */
export const requestLocationPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location Permission',
        message: 'This app needs access to your location',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );

    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      Alert.alert(
        'Permission Denied',
        'Location permission is permanently denied. Please enable it in settings.',
        [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Open Settings', onPress: () => Linking.openSettings()},
        ],
      );
      return false;
    } else {
      Alert.alert(
        'Permission Denied',
        'You need to allow location to use this feature.',
      );
      return false;
    }
  } catch (err) {
    console.warn('Error requesting location permission:', err);
    return false;
  }
};

/**
 * Turn on location (Android only)
 */
export const turnOnLocation = async () => {
  if (Platform.OS === 'android') {
    try {
      const enabled = await isLocationEnabled();
      console.log('Location enabled:', enabled);

      if (enabled) {
        return;
      }

      const enableResult = await promptForEnableLocationIfNeeded();
      console.log('Enable result:', enableResult);
    } catch (error: any) {
      if (error?.message?.includes('ERR00')) {
        ToastAndroid.show('GPS enabling cancelled ❌', ToastAndroid.LONG);
      } else {
        ToastAndroid.show('Failed to enable GPS ❌', ToastAndroid.LONG);
        console.error('turnOnLocation error:', error);
      }
      return false;
    }
  }
};

/**
 * Get the current location (latitude, longitude)
 */

export const getCurrentLocation = (): Promise<{
  latitude: number;
  longitude: number;
}> => {
  return new Promise((resolve, reject) => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let completed = false;

    const finish = (
      error?: any,
      location?: { latitude: number; longitude: number },
    ) => {
      if (completed) return;
      completed = true;

      if (timeoutId) clearTimeout(timeoutId);

      if (error) {
        reject(error);
      } else if (location) {
        resolve(location);
      }
    };

    timeoutId = setTimeout(() => {
      finish({
        code: 3,
        message: 'Location request timed out. Please check GPS and try again.',
      });
    }, 35000);

    Geolocation.getCurrentPosition(
      position => {
        finish(undefined, {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      error => {
        console.error('Current location error:', error);
        finish(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 0,
        forceRequestLocation: true,
        showLocationDialog: true,
      } as any,
    );
  });
};


/**
 * Watch location continuously and trigger callback on position changes
 */
export const watchLocation = (
  onLocationUpdate: (coords: { latitude: number; longitude: number }) => void,
  onError: (error: any) => void,
  enableHighAccuracy: boolean = false
): number => {
  return Geolocation.watchPosition(
    position => {
      const { latitude, longitude } = position.coords;
      onLocationUpdate({ latitude, longitude });
    },
    error => {
      console.log('Watch position error:', error);
      onError(error);
    },
    {
      enableHighAccuracy,
      distanceFilter: 10, // Trigger only if device moves by 10 meters
      interval: 10000,   // Request update every 10 seconds
      fastestInterval: 5000,
    }
  );
};

/**
 * Clear a location watch listener
 */
export const clearLocationWatch = (watchId: number): void => {
  Geolocation.clearWatch(watchId);
};

export const getAddressFromCoords = async (lat: number, lng: number) => {
  const apiKey = 'AIzaSyDp1m24jCv0artNLvNYGiRemEEjwAduk20';
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.results && data.results[0]) {
      console.log('API response:', data);
      return data.results[0].formatted_address;
    }
  } catch (error) {
    console.error('Error fetching address:', error);
  }
  return 'Unknown Address';
};
