import React, { useEffect } from 'react';
import {
    Alert,
    Linking,
    RefreshControl,
    ScrollView,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { useOrderDetails } from '../../api/hooks/useOrder';
import { AppNavigation } from '../../types/type';
import { parseToDecimal } from '../../utils/utils';
import { wsService } from '../../socket/websocket.service';
import { EVENT_TYPES } from '../../constants/event.constant';
import { useAuth } from '../../context/AuthContext';

import { styles } from './styles';
import { LoadingView } from './LoadingView';
import { ErrorView } from './ErrorView';
import { TopAppBar } from './TopAppBar';
import { OrderHeaderInfo } from './OrderHeaderInfo';
import { DeliveryProgressTimeline } from './DeliveryProgressTimeline';
import { PickupLocationCard } from './PickupLocationCard';
import { DeliveryLocationCard } from './DeliveryLocationCard';
import { ItemsSection } from './ItemsSection';
import { AmountSummarySection } from './AmountSummarySection';
import { BottomActionBar } from './BottomActionBar';
import { sendLocationUpdate, startLocationTracking, stopLocationTracking } from './tracking';

const OrderDetails = ({ navigation, route }: AppNavigation<'OrderDetails'>) => {
    const { deliveryId } = useAuth();
    const { orderId } = route.params || {};
    const { data: order, isLoading, isError, refetch, isFetching } = useOrderDetails({ id: orderId });

    // Always fetch fresh order details when screen mounts
    useEffect(() => {
        if (orderId) {
            refetch();
        }
    }, [orderId]);

    const isAssigned = !!(
        order?.orderDeliveryAssignment?.deliveryPartnerId &&
        String(order.orderDeliveryAssignment.deliveryPartnerId) === String(deliveryId)
    );

    const isAccepted = isAssigned && (
        order?.orderDeliveryAssignment?.status === 'ACCEPTED' ||
        order?.orderDeliveryAssignment?.status === 'PICKED_UP' ||
        order?.orderDeliveryAssignment?.status === 'DELIVERED' ||
        !!order?.orderDeliveryAssignment?.acceptedAt
    );

    useEffect(() => {
        if (!isAssigned || !deliveryId) return;

        let activeWatchId: number | null = null;

        if (order?.status && order.status !== 'DELIVERED' && order.status !== 'CANCELLED') {
            // Send a one-time immediate location update
            sendLocationUpdate(deliveryId);

            // Begin continuous tracking subscription
            startLocationTracking(deliveryId).then((watchId) => {
                activeWatchId = watchId;
            });
        }

        return () => {
            if (activeWatchId !== null) {
                stopLocationTracking(activeWatchId);
            }
        };
    }, [deliveryId, isAssigned, order?.status]);

    useEffect(() => {
        const handler = (msg: any) => {
            if (String(msg?.data?.orderId) === String(orderId)) {
                console.log(`📦 [OrderDetails] Order ${orderId} marked ready for pickup in real-time. Refetching...`);
                refetch();
            }
        };

        wsService.on(EVENT_TYPES.ORDER_READY_FOR_PICKUP, handler);
        return () => wsService.off(EVENT_TYPES.ORDER_READY_FOR_PICKUP, handler);
    }, [orderId, refetch]);

    if (isLoading) {
        return <LoadingView onBack={() => navigation.goBack()} />;
    }

    if (isError || !order) {
        return <ErrorView onBack={() => navigation.goBack()} onRetry={() => refetch()} />;
    }

    const handleCall = (phoneNumber: string) => {
        if (!phoneNumber) return;
        Linking.openURL(`tel:${phoneNumber}`);
    };

    const handleOpenMap = (latitude?: number | null, longitude?: number | null) => {
        if (!latitude || !longitude) {
            Alert.alert('Error', 'Location coordinates not available for this location.');
            return;
        }
        const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
        Linking.openURL(url).catch(() => {
            Alert.alert('Error', 'Failed to open map application.');
        });
    };

    const safeFormat = (dateStr: string | null | undefined, formatStr: string) => {
        if (!dateStr) return '';
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return '';
            return format(date, formatStr);
        } catch (e) {
            return '';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'CANCELLED': return '#EF4444';
            case 'DELIVERED': return '#22C55E';
            case 'PREPARING': return '#FB9240';
            case 'READY_FOR_PICKUP': return '#8819c8';
            default: return '#64748B';
        }
    };

    const getProgressIndex = (status: string) => {
        switch (status) {
            case 'DELIVERED': return 3;
            case 'OUT_FOR_DELIVERY': return 2;
            case 'READY_FOR_PICKUP':
            case 'PREPARING':
            case 'DELIVERY_PENDING': return 1;
            default: return 0;
        }
    };

    const vendor = order.orderVendorAssignments?.vendor;
    const customer = order.address;
    const progressIndex = getProgressIndex(order.status);

    const isPastDeliveredWindow = (() => {
        if (order?.status !== 'DELIVERED') return false;
        const deliveredTimeStr = order.timestamps?.deliveredAt || order.timestamps?.actualDelivery;
        if (!deliveredTimeStr) return false;
        const deliveredTime = new Date(deliveredTimeStr).getTime();
        const currentTime = new Date().getTime();
        const diffMs = currentTime - deliveredTime;
        const diffMins = diffMs / (1000 * 60);
        return diffMins > 30;
    })();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={
                    <RefreshControl
                        refreshing={isFetching}
                        onRefresh={refetch}
                        colors={['#8819c8']}
                    />
                }
            >
                {/* Top App Bar */}
                <TopAppBar onBack={() => navigation.goBack()} />

                {/* Order Header */}
                <OrderHeaderInfo
                    orderNumber={order.orderNumber}
                    placedAt={order.timestamps.placedAt}
                    paymentMethod={order.paymentMethod}
                    status={order.status}
                    safeFormat={safeFormat}
                    getStatusColor={getStatusColor}
                />

                {/* Delivery Progress Timeline */}
                <DeliveryProgressTimeline progressIndex={progressIndex} />

                {/* Pickup Location Card */}
                {!isPastDeliveredWindow && (
                    <PickupLocationCard
                        vendor={vendor}
                        isAssigned={isAssigned}
                        handleCall={handleCall}
                        handleOpenMap={handleOpenMap}
                    />
                )}

                {/* Delivery Location Card */}
                {!isPastDeliveredWindow && (
                    <DeliveryLocationCard
                        customer={customer}
                        isAssigned={isAssigned}
                        estimatedDelivery={order.timestamps.estimatedDelivery}
                        handleCall={handleCall}
                        handleOpenMap={handleOpenMap}
                        safeFormat={safeFormat}
                    />
                )}

                {/* Items Section */}
                <ItemsSection items={order.items} parseToDecimal={parseToDecimal} />

                {/* Amount Summary */}
                <AmountSummarySection
                    itemTotal={order.itemTotal}
                    deliveryFee={order.deliveryFee}
                    platformFee={order.platformFee}
                    gstOnPlatform={order.gstOnPlatform}
                    packingFee={order.packingFee}
                    surcharge={order.surcharge}
                    subtotal={order.subtotal}
                    totalPay={order.orderDeliveryAssignment?.totalPay}
                    parseToDecimal={parseToDecimal}
                    hideBillingDetails={isPastDeliveredWindow}
                    deliveryPay={order.deliveryPay}
                    payments={order.payments}
                    paidAmount={order.paidAmount}
                    paymentMethod={order.paymentMethod}
                />
            </ScrollView>

            {/* Sticky Bottom Action Bar */}
            <BottomActionBar orderId={order.id} status={order.status} isAccepted={isAccepted} />
        </SafeAreaView>
    );
};

export default OrderDetails;
