import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { format } from 'date-fns';
import { COLORS } from '../../themes/theme';
import { 
  BroadcastStatus, 
  OrderStatus 
} from '../../types/order.types';
import { parseToDecimal } from '../../utils/utils';
import { AcceptOrderButton, RejectOrderButton } from './order.action';

const { width } = Dimensions.get('window');

interface OrderCardProps {
  item: any; // DeliveryBroadcastItem or DeliveryAssignmentItem
  onPress?: () => void;
}

/**
 * Industry Standard Professional Order Card
 * Designed for high readability, premium aesthetics, and responsive layout.
 */
export const OrderCard = ({ item, onPress }: OrderCardProps) => {
    const isBroadcast = !!item.notifiedAt;
    const order = item.order;
    const vendor = order.orderVendorAssignments?.vendor;
    const notifiedAt = isBroadcast ? item.notifiedAt : order.createdAt;
    
    // Determine Status
    const getStatusInfo = () => {
        if (isBroadcast && item.status === BroadcastStatus.PENDING) {
            return { label: 'NEW REQUEST', color: COLORS.primary };
        }
        const status = order.status;
        switch (status) {
            case OrderStatus.OUT_FOR_DELIVERY: return { label: 'ON THE WAY', color: '#3B82F6' };
            case OrderStatus.READY_FOR_PICKUP: return { label: 'READY FOR PICKUP', color: '#F59E0B' };
            case OrderStatus.PREPARING: return { label: 'PREPARING', color: '#8B5CF6' };
            case OrderStatus.DELIVERED: return { label: 'DELIVERED', color: '#10B981' };
            case OrderStatus.CANCELLED: return { label: 'CANCELLED', color: '#EF4444' };
            default: return { label: status.replace(/_/g, ' '), color: COLORS.muted };
        }
    };

    const statusInfo = getStatusInfo();

    return (
        <View style={styles.cardContainer}>
            <TouchableOpacity 
                activeOpacity={0.8} 
                onPress={onPress}
                style={styles.cardContent}
            >
                {/* Header Section */}
                <View style={styles.header}>
                    <View style={styles.orderIdentity}>
                        <View style={styles.packageIcon}>
                            <MaterialCommunityIcons name="package-variant-closed" size={18} color={COLORS.primary} />
                        </View>
                        <View style={styles.idGroup}>
                            <Text style={styles.orderNo}>#{order.orderNumber.split('-').pop()}</Text>
                            <Text style={styles.timeText}>{format(new Date(notifiedAt), 'hh:mm aa')}</Text>
                        </View>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: statusInfo.color + '15' }]}>
                        <View style={[styles.statusDot, { backgroundColor: statusInfo.color }]} />
                        <Text 
                            style={[styles.statusText, { color: statusInfo.color }]}
                            numberOfLines={1}
                            adjustsFontSizeToFit
                        >
                            {statusInfo.label}
                        </Text>
                    </View>
                </View>

                {/* Logistics / Journey Section */}
                <View style={styles.journeyContainer}>
                    <View style={styles.timeline}>
                        <View style={styles.timelineDot} />
                        <View style={styles.timelineLine} />
                        <View style={styles.timelineSquare} />
                    </View>
                    
                    <View style={styles.addressContainer}>
                        <View style={styles.addressBlock}>
                            <Text style={styles.addressLabel}>PICKUP</Text>
                            <Text style={styles.shopName} numberOfLines={1}>{vendor?.shopName || 'Minta Fresh Store'}</Text>
                            <Text style={styles.addressSub} numberOfLines={1}>{vendor?.mainAddress || 'Store location unavailable'}</Text>
                        </View>
                        
                        <View style={styles.addressBlock}>
                            <Text style={styles.addressLabel}>DROP</Text>
                            <Text style={styles.customerName} numberOfLines={1}>{order.address?.receiverName || 'Customer'}</Text>
                            <Text style={styles.addressSub} numberOfLines={1}>{order.address?.mainAddress || 'Drop address unavailable'}</Text>
                        </View>
                    </View>
                </View>

                {/* Footer / Earnings Section */}
                <View style={styles.footer}>
                    <View style={styles.footerLeft}>
                        <View style={styles.itemCount}>
                            <MaterialCommunityIcons name="layers-outline" size={14} color={COLORS.muted} />
                            <Text style={styles.itemCountText}>{order.items?.length || 0} Items</Text>
                        </View>
                        <View style={styles.separator} />
                        <View style={styles.itemCount}>
                            <MaterialCommunityIcons 
                                name={order.paymentMethod === 'WALLET' ? "wallet-outline" : "cash"} 
                                size={14} 
                                color={COLORS.muted} 
                            />
                            <Text style={styles.itemCountText}>
                                {order.paymentMethod === 'WALLET' ? 'Paid via Wallet' : 'Cash on Delivery'}
                            </Text>
                        </View>
                    </View>
                    
                    <View style={styles.earningsBlock}>
                        <Text style={styles.earningsLabel}>Your Earning</Text>
                        <Text style={styles.earningsValue}>₹{parseToDecimal(item.partnerPayout).toFixed(2)}</Text>
                    </View>
                </View>
            </TouchableOpacity>

            {/* Action Section (Only for New Broadcasts) */}
            {isBroadcast && item.status === BroadcastStatus.PENDING && (
                <View style={styles.actionRow}>
                    <View style={styles.actionBtn}>
                        <RejectOrderButton orderId={item.orderId} />
                    </View>
                    <View style={[styles.actionBtn, styles.alignRight]}>
                        <AcceptOrderButton orderId={item.orderId} />
                    </View>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: '#fff',
        borderRadius: 24,
        marginBottom: 20,
        width: '100%',
        // Premium Elevation
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 6,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        overflow: 'hidden',
    },
    cardContent: {
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    orderIdentity: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
        marginRight: 10,
    },
    packageIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: COLORS.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    idGroup: {
        justifyContent: 'center',
    },
    orderNo: {
        fontSize: 15,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    timeText: {
        fontSize: 11,
        color: COLORS.muted,
        fontWeight: '600',
        marginTop: 2,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        maxWidth: '45%',
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    statusText: {
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    journeyContainer: {
        flexDirection: 'row',
        marginBottom: 22,
    },
    timeline: {
        width: 16,
        alignItems: 'center',
        paddingTop: 6,
    },
    timelineDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: COLORS.primary,
        backgroundColor: '#fff',
    },
    timelineLine: {
        width: 2,
        flex: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 4,
    },
    timelineSquare: {
        width: 10,
        height: 10,
        backgroundColor: COLORS.textPrimary,
        borderRadius: 2,
    },
    addressContainer: {
        flex: 1,
        marginLeft: 16,
        gap: 18,
    },
    addressBlock: {
        justifyContent: 'center',
    },
    addressLabel: {
        fontSize: 9,
        fontWeight: '900',
        color: COLORS.muted,
        letterSpacing: 0.8,
        marginBottom: 4,
    },
    shopName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    customerName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    addressSub: {
        fontSize: 12,
        color: COLORS.muted,
        marginTop: 2,
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F8FAFC',
        paddingTop: 18,
    },
    footerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemCount: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    itemCountText: {
        fontSize: 12,
        color: COLORS.muted,
        fontWeight: '600',
    },
    separator: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#E2E8F0',
        marginHorizontal: 10,
    },
    earningsBlock: {
        alignItems: 'flex-end',
    },
    earningsLabel: {
        fontSize: 10,
        color: COLORS.muted,
        fontWeight: '700',
        marginBottom: 2,
    },
    earningsValue: {
        fontSize: 18,
        fontWeight: '900',
        color: COLORS.primary,
    },
    actionRow: {
        flexDirection: 'row',
        padding: 16,
        paddingTop: 0,
        borderTopWidth: 0,
        gap: 15,
    },
    actionBtn: {
        flex: 1,
    },
    alignRight: {
        alignItems: 'flex-end',
    },
    disabledButton: {
        opacity: 0.5,
    }
});
