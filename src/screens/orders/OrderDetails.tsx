import React from 'react';
import {
    ActivityIndicator,
    Alert,
    Linking,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { format } from 'date-fns';
import { useOrderDetails } from '../../api/hooks/useOrder';
import { AppNavigation } from '../../types/type';
import { parseToDecimal } from '../../utils/utils';
import { PickupOrderButton, DeliverOrderButton } from '../../components/order/order.action';
import { wsService } from '../../socket/websocket.service';
import { EVENT_TYPES } from '../../constants/event.constant';
import { useAuth } from '../../context/AuthContext';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fafafa',
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        zIndex: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        flex: 1,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
    },
    historyButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: 16,
        paddingBottom: 100, // Account for bottom bar
    },
    orderHeader: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 16,
    },
    headerRow: {
        flexDirection: 'row',
        width: '100%',
        marginBottom: 4,
    },
    headerItem: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 8,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: 'rgba(136, 136, 136, 0.2)',
        borderRightWidth: StyleSheet.hairlineWidth,
        borderRightColor: 'rgba(136, 136, 136, 0.2)',
    },
    headerItemLastInRow: {
        borderRightWidth: 0,
    },
    headerItemBottomRow: {
        borderBottomWidth: 0,
    },
    label: {
        fontSize: 12,
        fontWeight: '500',
        color: '#888888',
        marginBottom: 4,
    },
    value: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4a4a4a',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(136, 25, 200, 0.1)',
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 999,
    },
    statusText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#8819c8',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222222',
        paddingHorizontal: 8,
        paddingBottom: 8,
    },
    timelineContainer: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 16,
    },
    timeline: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    timelineStep: {
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
    },
    timelineCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleCompleted: {
        backgroundColor: '#b58ff0',
    },
    circleCurrent: {
        backgroundColor: '#8819c8',
    },
    circleUpcoming: {
        backgroundColor: 'rgba(136, 136, 136, 0.2)',
    },
    circleRing: {
        borderWidth: 4,
        borderColor: 'rgba(136, 25, 200, 0.2)',
        borderRadius: 12,
    },
    timelineLine: {
        height: 2,
        backgroundColor: '#b58ff0',
        flex: 1,
        marginHorizontal: 8,
    },
    timelineLineCurrent: {
        backgroundColor: '#8819c8',
    },
    timelineLineUpcoming: {
        backgroundColor: 'rgba(136, 136, 136, 0.2)',
    },
    stepLabel: {
        fontSize: 12,
        color: '#888888',
        marginTop: 4,
        textAlign: 'center',
    },
    stepLabelCurrent: {
        fontWeight: '600',
        color: '#8819c8',
    },
    locationCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 16,
    },
    locationHeader: {
        fontSize: 14,
        fontWeight: '500',
        color: '#888888',
        marginBottom: 4,
    },
    locationName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 4,
    },
    locationAddress: {
        fontSize: 16,
        color: '#4a4a4a',
        marginBottom: 4,
    },
    locationSubtext: {
        fontSize: 14,
        color: '#888888',
    },
    actionButtons: {
        flexDirection: 'row',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: 'rgba(136, 136, 136, 0.1)',
        padding: 16,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 44,
        marginHorizontal: 4,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: '#8819c8',
    },
    actionButtonPrimary: {
        backgroundColor: '#8819c8',
        borderColor: '#8819c8',
    },
    actionButtonText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#8819c8',
        marginLeft: 8,
    },
    actionButtonTextPrimary: {
        color: '#ffffff',
    },
    itemsSection: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 16,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: 'rgba(136, 136, 136, 0.1)',
    },
    itemRowLast: {
        borderBottomWidth: 0,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4a4a4a',
    },
    itemQty: {
        fontSize: 14,
        color: '#888888',
        marginTop: 4,
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: '500',
        color: '#4a4a4a',
    },
    summarySection: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 4,
    },
    summaryDivider: {
        borderTopWidth: 1,
        borderTopColor: 'rgba(136, 136, 136, 0.2)',
        borderStyle: 'dashed',
        marginVertical: 8,
    },
    summaryTotal: {
        fontWeight: 'bold',
        color: '#222222',
        fontSize: 16,
    },
    earningsBox: {
        backgroundColor: 'rgba(136, 25, 200, 0.1)',
        padding: 12,
        borderRadius: 12,
        marginTop: 8,
    },
    earningsText: {
        fontWeight: 'bold',
        color: '#8819c8',
        fontSize: 16,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#ffffff',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: 'rgba(136, 136, 136, 0.1)',
        padding: 16,
        zIndex: 10,
    },
    deliverButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        backgroundColor: '#8819c8',
        borderRadius: 24,
        shadowColor: '#8819c8',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    deliverText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ffffff',
    },
});

const OrderDetails = ({ navigation, route }: AppNavigation<'OrderDetails'>) => {
    const { deliveryId } = useAuth();
    const { orderId } = route.params || {};
    const { data: order, isLoading, isError, refetch, isFetching } = useOrderDetails({ id: orderId });

    const isAssigned = !!(order?.orderDeliveryAssignment?.deliveryPartnerId && String(order.orderDeliveryAssignment.deliveryPartnerId) === String(deliveryId));

    React.useEffect(() => {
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
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Icon name="arrow-back" size={24} color="#222222" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Order Details</Text>
                    <View style={styles.historyButton} />
                </View>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="#8819c8" />
                </View>
            </SafeAreaView>
        );
    }

    if (isError || !order) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Icon name="arrow-back" size={24} color="#222222" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Order Details</Text>
                    <View style={styles.historyButton} />
                </View>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                    <Text style={{ fontSize: 16, color: '#888888', textAlign: 'center', marginBottom: 20 }}>
                        Failed to load order details.
                    </Text>
                    <TouchableOpacity style={{ padding: 12, backgroundColor: '#8819c8', borderRadius: 8 }} onPress={() => refetch()}>
                        <Text style={{ color: '#ffffff', fontWeight: 'bold' }}>Retry</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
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
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Icon name="arrow-back" size={24} color="#222222" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Order Details</Text>
                    <TouchableOpacity style={styles.historyButton}>
                        <Icon name="history" size={24} color="#222222" />
                    </TouchableOpacity>
                </View>

                {/* Order Header */}
                <View style={styles.orderHeader}>
                    <View style={styles.headerRow}>
                        <View style={[styles.headerItem, styles.headerItemLastInRow]}>
                            <Text style={styles.label}>Order ID</Text>
                            <Text style={styles.value}>#{order.orderNumber.split('-').pop()}</Text>
                        </View>
                        <View style={styles.headerItem}>
                            <Text style={styles.label}>Placed On</Text>
                            <Text style={styles.value}>{safeFormat(order.timestamps.placedAt, 'MMM d, h:mm a')}</Text>
                        </View>
                    </View>
                    <View style={styles.headerRow}>
                        <View style={[styles.headerItem, styles.headerItemBottomRow, styles.headerItemLastInRow]}>
                            <Text style={styles.label}>Payment</Text>
                            <Text style={styles.value}>{order.paymentMethod.replace(/_/g, ' ')}</Text>
                        </View>
                        <View style={[styles.headerItem, styles.headerItemBottomRow]}>
                            <Text style={styles.label}>Status</Text>
                            <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(order.status)}15` }]}>
                                <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>{order.status.replace(/_/g, ' ')}</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Delivery Progress Timeline */}
                <Text style={styles.sectionTitle}>Delivery Progress</Text>
                <View style={styles.timelineContainer}>
                    <View style={styles.timeline}>
                        <View style={styles.timelineStep}>
                            <View style={[
                                styles.timelineCircle, 
                                progressIndex > 0 ? styles.circleCompleted : progressIndex === 0 ? [styles.circleCurrent, styles.circleRing] : [styles.circleUpcoming, { opacity: 0.5 }]
                            ]}>
                                <Icon name={progressIndex > 0 ? "check" : "assignment"} size={16} color={progressIndex < 0 ? "#4a4a4a" : "#ffffff"} />
                            </View>
                            <Text style={[styles.stepLabel, progressIndex === 0 && styles.stepLabelCurrent, progressIndex < 0 && { opacity: 0.5 }]}>Accepted</Text>
                        </View>
                        <View style={[styles.timelineLine, progressIndex > 1 ? undefined : progressIndex === 1 ? styles.timelineLineCurrent : styles.timelineLineUpcoming, { marginHorizontal: 0 }]} />
                        
                        <View style={styles.timelineStep}>
                            <View style={[
                                styles.timelineCircle, 
                                progressIndex > 1 ? styles.circleCompleted : progressIndex === 1 ? [styles.circleCurrent, styles.circleRing] : [styles.circleUpcoming, { opacity: 0.5 }]
                            ]}>
                                <Icon name={progressIndex > 1 ? "check" : "store"} size={16} color={progressIndex < 1 ? "#4a4a4a" : "#ffffff"} />
                            </View>
                            <Text style={[styles.stepLabel, progressIndex === 1 && styles.stepLabelCurrent, progressIndex < 1 && { opacity: 0.5 }]}>Picked Up</Text>
                        </View>
                        <View style={[styles.timelineLine, progressIndex > 2 ? undefined : progressIndex === 2 ? styles.timelineLineCurrent : styles.timelineLineUpcoming, { marginHorizontal: 0 }]} />
                        
                        <View style={styles.timelineStep}>
                            <View style={[
                                styles.timelineCircle, 
                                progressIndex > 2 ? styles.circleCompleted : progressIndex === 2 ? [styles.circleCurrent, styles.circleRing] : [styles.circleUpcoming, { opacity: 0.5 }]
                            ]}>
                                <Icon name={progressIndex > 2 ? "check" : "local-shipping"} size={16} color={progressIndex < 2 ? "#4a4a4a" : "#ffffff"} />
                            </View>
                            <Text style={[styles.stepLabel, progressIndex === 2 && styles.stepLabelCurrent, progressIndex < 2 && { opacity: 0.5 }]}>In Transit</Text>
                        </View>
                        <View style={[styles.timelineLine, progressIndex > 3 ? undefined : progressIndex === 3 ? styles.timelineLineCurrent : styles.timelineLineUpcoming, { marginHorizontal: 0 }]} />
                        
                        <View style={styles.timelineStep}>
                            <View style={[
                                styles.timelineCircle, 
                                progressIndex >= 3 ? styles.circleCompleted : [styles.circleUpcoming, { opacity: 0.5 }]
                            ]}>
                                <Icon name={progressIndex >= 3 ? "check" : "home"} size={16} color={progressIndex < 3 ? "#4a4a4a" : "#ffffff"} />
                            </View>
                            <Text style={[styles.stepLabel, progressIndex >= 3 && styles.stepLabelCurrent, progressIndex < 3 && { opacity: 0.5 }]}>Delivered</Text>
                        </View>
                    </View>
                </View>

                {/* Pickup Location Card */}
                {vendor && (
                    <View style={styles.locationCard}>
                        <View style={{ padding: 16 }}>
                            <Text style={styles.locationHeader}>Pickup Location</Text>
                            <Text style={styles.locationName}>{vendor.shopName}</Text>
                            <View>
                                <Text style={styles.locationAddress}>{isAssigned ? (vendor.completeAddress || vendor.mainAddress) : `${vendor.mainAddress || 'Store Location'} (Accept order to view full address)`}</Text>
                            </View>
                        </View>
                        {isAssigned && (
                            <View style={styles.actionButtons}>
                                <TouchableOpacity style={styles.actionButton} onPress={() => handleCall(vendor.mobile)}>
                                    <Icon name="call" size={20} color="#8819c8" />
                                    <Text style={styles.actionButtonText}>Call Vendor</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.actionButton, styles.actionButtonPrimary]} onPress={() => handleOpenMap(vendor.latitude, vendor.longitude)}>
                                    <Icon name="navigation" size={20} color="#ffffff" />
                                    <Text style={[styles.actionButtonText, styles.actionButtonTextPrimary]}>Navigate</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                )}

                {/* Delivery Location Card */}
                {customer && (
                    <View style={styles.locationCard}>
                        <View style={{ padding: 16 }}>
                            <Text style={styles.locationHeader}>Delivery Location</Text>
                            <Text style={styles.locationName}>{isAssigned ? (customer.receiverName || 'Guest User') : 'Customer (Accept order to view)'}</Text>
                            <View>
                                <Text style={styles.locationAddress}>{isAssigned ? (customer.completeAddress || customer.mainAddress) : `${customer.mainAddress || 'Customer Location'} (Accept order to view full address)`}</Text>
                                {isAssigned && order.timestamps.estimatedDelivery && (
                                    <Text style={styles.locationSubtext}>Est. Delivery: {safeFormat(order.timestamps.estimatedDelivery, 'h:mm a')}</Text>
                                )}
                            </View>
                        </View>
                        {isAssigned && (
                            <View style={styles.actionButtons}>
                                <TouchableOpacity style={styles.actionButton} onPress={() => handleCall(customer.receiverContact)}>
                                    <Icon name="call" size={20} color="#8819c8" />
                                    <Text style={styles.actionButtonText}>Call Customer</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.actionButton, styles.actionButtonPrimary]} onPress={() => handleOpenMap(customer.latitude, customer.longitude)}>
                                    <Icon name="navigation" size={20} color="#ffffff" />
                                    <Text style={[styles.actionButtonText, styles.actionButtonTextPrimary]}>Navigate</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                )}

                {/* Items Section */}
                <Text style={styles.sectionTitle}>Items</Text>
                <View style={styles.itemsSection}>
                    {order.items.map((item, index) => (
                        <View key={item.id} style={[styles.itemRow, index === order.items.length - 1 ? styles.itemRowLast : {}]}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.itemName}>
                                    {item.product.name}
                                    {item.product.weight ? ` (${item.product.weight})` : ''}
                                    {item.product.pieces ? ` (${item.product.pieces} pcs)` : ''}
                                </Text>
                                <Text style={styles.itemQty}>Qty: {item.quantity}</Text>
                            </View>
                            <Text style={styles.itemPrice}>₹{parseToDecimal(item.totalPrice).toFixed(2)}</Text>
                        </View>
                    ))}
                </View>

                {/* Amount Summary */}
                <Text style={styles.sectionTitle}>Amount Summary</Text>
                <View style={styles.summarySection}>
                    <View style={styles.summaryRow}>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Item Total</Text>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(order.itemTotal).toFixed(2)}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Delivery Fee</Text>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(order.deliveryFee).toFixed(2)}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Platform Fee</Text>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(order.platformFee).toFixed(2)}</Text>
                    </View>
                    <View style={styles.summaryDivider} />
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryTotal}>Total Payable</Text>
                        <Text style={styles.summaryTotal}>₹{parseToDecimal(order.subtotal).toFixed(2)}</Text>
                    </View>
                    <View style={styles.earningsBox}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.earningsText}>Your Earnings</Text>
                            <Text style={styles.earningsText}>₹{parseToDecimal(order.orderDeliveryAssignment?.totalPay).toFixed(2)}</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Sticky Bottom Action Bar */}
            {(order.status === 'READY_FOR_PICKUP' || order.status === 'OUT_FOR_DELIVERY') && (
                <View style={styles.bottomBar}>
                    {order.status === 'READY_FOR_PICKUP' ? (
                        <PickupOrderButton 
                            orderId={order.id} 
                            type="text" 
                            style={[styles.deliverButton, { backgroundColor: '#22C55E', shadowColor: '#22C55E' }]}
                        />
                    ) : (
                        <DeliverOrderButton 
                            orderId={order.id} 
                            type="text" 
                            style={styles.deliverButton}
                        />
                    )}
                </View>
            )}
        </SafeAreaView>
    );
};

export default OrderDetails;