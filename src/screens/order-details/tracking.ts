import { 
  getCurrentLocation, 
  watchLocation, 
  clearLocationWatch, 
  checkLocationPermission, 
  requestLocationPermission, 
  turnOnLocation 
} from '../../utils/permissions/location';
import { wsService } from '../../socket/websocket.service';
import { EVENT_TYPES } from '../../constants/event.constant';

/**
 * Sends the current delivery location to the server via WebSocket (one-time).
 */
export const sendLocationUpdate = async (
    deliveryId: string
): Promise<void> => {
    try {
        let hasPermission = await checkLocationPermission();
        if (!hasPermission) {
            hasPermission = await requestLocationPermission();
        }
        if (!hasPermission) return;

        await turnOnLocation();

        const location = await getCurrentLocation();
        wsService.send({
            type: EVENT_TYPES.DELIVERY_LOCATION_UPDATE,
            data: {
                deliveryId,
                latitude: location?.latitude,
                longitude: location?.longitude,
                timestamp: new Date().toISOString(),
            },
        });
    } catch (error) {
        console.error('Error getting location or sending tracking update:', error);
    }
};

/**
 * Subscribes to continuous location updates and transmits them via WebSocket.
 * Returns the watch ID so it can be cleared on unmount.
 */
export const startLocationTracking = async (
    deliveryId: string
): Promise<number | null> => {
    try {
        let hasPermission = await checkLocationPermission();
        if (!hasPermission) {
            hasPermission = await requestLocationPermission();
        }
        if (!hasPermission) {
            console.warn('[Tracking] Location permission not granted.');
            return null;
        }

        await turnOnLocation();

        const watchId = watchLocation(
            (location) => {
                wsService.send({
                    type: EVENT_TYPES.DELIVERY_LOCATION_UPDATE,
                    data: {
                        deliveryId,
                        latitude: location.latitude,
                        longitude: location.longitude,
                        timestamp: new Date().toISOString(),
                    },
                });
            },
            (error) => {
                console.error('[Tracking] Watch location error:', error);
            },
            true // high accuracy
        );

        return watchId;
    } catch (error) {
        console.error('[Tracking] Error starting location watch:', error);
        return null;
    }
};

/**
 * Stops continuous location tracking.
 */
export const stopLocationTracking = (watchId: number): void => {
    clearLocationWatch(watchId);
};
