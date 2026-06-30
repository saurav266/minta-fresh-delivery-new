import { getCurrentLocation } from '../../utils/permissions/location';
import { wsService } from '../../socket/websocket.service';
import { EVENT_TYPES } from '../../constants/event.constant';

/**
 * Sends the current delivery location to the server via WebSocket.
 * Only sends deliveryId, latitude, longitude, and timestamp.
 * Server will map it to all active orders assigned to the delivery partner.
 */
export const sendLocationUpdate = async (
    deliveryId: string
): Promise<void> => {
    try {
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
