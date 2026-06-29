import { queryClient } from "../../api/queryClient";

/**
 * Handler for the 'new_delivery_order' WebSocket event.
 * Invalidates the React Query cache so the UI refetches fresh data with the new order.
 * 
 * @param msg - The WebSocket message payload from the server
 */
export const handleNewDeliveryOrder = (msg: any): boolean => {
    if (!msg?.data) return false;

    console.log('📡 [WS] New Delivery Order Received:', msg.data.orderNumber);

    // Invalidate the deliveryBroadcastedOrders cache so the list refetches
    // with the new order included from the server
    queryClient.invalidateQueries({ queryKey: ['deliveryBroadcastedOrders'] });

    return true;
};

/**
 * Handler for the 'order_ready_for_pickup' WebSocket event.
 * Invalidates the relevant React Query caches to show the status updates in real-time.
 */
export const handleOrderReady = (msg: any): void => {
    if (!msg?.data) return;

    console.log('📡 [WS] Order Ready for Pickup:', msg.data.orderNumber);

    // Invalidate the caches so that the delivery partner gets real-time update
    queryClient.invalidateQueries({ queryKey: ['deliveryBroadcastedOrders'] });
    queryClient.invalidateQueries({ queryKey: ['deliveryAssignments'] });
    queryClient.invalidateQueries({ queryKey: ['order-details'] });
};
