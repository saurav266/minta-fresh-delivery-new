import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../../themes/theme';

const MyOrdersScreen = () => {
    const [activeTab, setActiveTab] = useState('All');

    const tabs = ['All', 'Pending', 'Accepted', 'Picked Up', 'In Transit', 'Delivered', 'Cancelled'];

    const orders = [
        {
            id: '12345',
            date: 'Today, 02:30 PM',
            status: 'Pending',
            statusColor: '#D97706',
            statusBg: '#FEF3C7',
            vendor: 'Fresh Meats',
            vendorAddress: '123 Market St, Metrovillle',
            customer: 'Jane Doe',
            customerAddress: '456 Home Ave, Suburbia',
            earning: '$7.50',
            hasTimer: false,
            actions: ['reject', 'accept'],
        },
        {
            id: '12332',
            date: 'Today, 02:15 PM',
            status: 'Accepted',
            statusColor: '#1E40AF',
            statusBg: '#DBEAFE',
            vendor: 'The Butcher Shop',
            vendorAddress: '789 Commerce Rd, Downtown',
            customer: 'John Smith',
            customerAddress: '101 Residential Blvd, Uptown',
            timer: '08:32',
            hasTimer: true,
            actions: ['navigate'],
        },
        {
            id: '12210',
            date: 'Today, 01:50 PM',
            status: 'In Transit',
            statusColor: COLORS.primary,
            statusBg: 'rgba(181, 143, 240, 0.2)',
            vendor: 'Quality Cuts',
            vendorAddress: '555 Downtown Ave, City Center',
            customer: 'Emily White',
            customerAddress: '222 Suburb Ln, Westside',
            hasTimer: false,
            actions: ['delivered'],
        },
        {
            id: '12109',
            date: 'May 21, 04:30 PM',
            status: 'Delivered',
            statusColor: '#15803D',
            statusBg: '#DCFCE7',
            vendor: 'Meat Masters',
            vendorAddress: '321 Butcher Ln, Old Town',
            customer: 'Sarah Jones',
            customerAddress: '987 Residence St, East End',
            earning: '$8.20',
            earningColor: '#16A34A',
            hasTimer: false,
            actions: [],
        },
        {
            id: '12005',
            date: 'May 20, 11:10 AM',
            status: 'Cancelled',
            statusColor: '#991B1B',
            statusBg: 'rgba(255, 159, 163, 0.2)',
            vendor: 'Farm Fresh Meats',
            vendorAddress: '456 Country Rd, Farmdale',
            customer: 'Michael Brown',
            customerAddress: '789 Villa Ct, Lakeside',
            cancelReason: 'Customer cancelled the order.',
            hasTimer: false,
            actions: [],
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Orders</Text>
                <View style={styles.headerActions}>
                    <TouchableOpacity style={styles.iconButton}>
                        <Icon name="search" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <Icon name="tune" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabsWrapper}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.tabsContainer}
                    contentContainerStyle={styles.tabsContent}
                >
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={styles.tabItem}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    activeTab === tab && styles.tabTextActive,
                                ]}
                            >
                                {tab}
                            </Text>
                            <View
                                style={[
                                    styles.tabIndicator,
                                    activeTab === tab && styles.tabIndicatorActive,
                                ]}
                            />
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Orders List */}
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {orders.map((order) => (
                    <View key={order.id} style={styles.orderCard}>
                        {/* Order Header */}
                        <View style={styles.orderHeader}>
                            <View>
                                <Text style={styles.orderId}>Order #{order.id}</Text>
                                <Text style={styles.orderDate}>{order.date}</Text>
                            </View>
                            <View
                                style={[
                                    styles.statusBadge,
                                    { backgroundColor: order.statusBg },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.statusText,
                                        { color: order.statusColor },
                                    ]}
                                >
                                    {order.status}
                                </Text>
                            </View>
                        </View>

                        {/* Timer (for Accepted orders) */}
                        {order.hasTimer && (
                            <View style={styles.timerSection}>
                                <Text style={styles.timerLabel}>Time to reach vendor</Text>
                                <Text style={styles.timerValue}>{order.timer}</Text>
                            </View>
                        )}

                        {/* Divider */}
                        {!order.hasTimer && <View style={styles.dashedDivider} />}

                        {/* Location Details */}
                        <View style={styles.locationSection}>
                            <View style={styles.locationRow}>
                                <Icon name="storefront" size={18} color={COLORS.primary} />
                                <View style={styles.locationText}>
                                    <Text style={styles.locationName}>{order.vendor}</Text>
                                    <Text style={styles.locationAddress}>{order.vendorAddress}</Text>
                                </View>
                            </View>
                            <View style={styles.locationRow}>
                                <Icon name="home" size={18} color={COLORS.highlight} />
                                <View style={styles.locationText}>
                                    <Text style={styles.locationName}>{order.customer}</Text>
                                    <Text style={styles.locationAddress}>{order.customerAddress}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Earning Section */}
                        {order.earning && order.status !== 'Pending' && (
                            <>
                                <View style={styles.dashedDivider} />
                                <View style={styles.earningRow}>
                                    <Text style={styles.earningLabel}>
                                        {order.status === 'Delivered' ? 'Earning' : 'Estimated Earning'}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.earningValue,
                                            order.earningColor && { color: order.earningColor },
                                        ]}
                                    >
                                        {order.earning}
                                    </Text>
                                </View>
                            </>
                        )}

                        {/* Pending Order Earning */}
                        {order.earning && order.status === 'Pending' && (
                            <>
                                <View style={styles.dashedDivider} />
                                <View style={styles.earningRow}>
                                    <Text style={styles.earningLabel}>Estimated Earning</Text>
                                    <Text style={styles.earningValue}>{order.earning}</Text>
                                </View>
                            </>
                        )}

                        {/* Cancel Reason */}
                        {order.cancelReason && (
                            <View style={styles.cancelReasonBox}>
                                <Text style={styles.cancelReasonText}>
                                    <Text style={styles.cancelReasonLabel}>Reason:</Text> {order.cancelReason}
                                </Text>
                            </View>
                        )}

                        {/* Action Buttons */}
                        {order.actions.length > 0 && (
                            <View style={styles.actionsContainer}>
                                {order.actions.includes('reject') && (
                                    <TouchableOpacity style={styles.rejectButton}>
                                        <Text style={styles.rejectButtonText}>Reject</Text>
                                    </TouchableOpacity>
                                )}
                                {order.actions.includes('accept') && (
                                    <TouchableOpacity style={styles.acceptButton}>
                                        <Text style={styles.acceptButtonText}>Accept</Text>
                                    </TouchableOpacity>
                                )}
                                {order.actions.includes('navigate') && (
                                    <TouchableOpacity style={styles.primaryButtonFull}>
                                        <Text style={styles.primaryButtonText}>Navigate to Vendor</Text>
                                    </TouchableOpacity>
                                )}
                                {order.actions.includes('delivered') && (
                                    <TouchableOpacity style={styles.primaryButtonFull}>
                                        <Text style={styles.primaryButtonText}>Mark as Delivered</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        )}
                    </View>
                ))}
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="home" size={24} color={COLORS.muted} />
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="payments" size={24} color={COLORS.muted} />
                    <Text style={styles.navText}>Earnings</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="list-alt" size={24} color={COLORS.primary} />
                    <Text style={[styles.navText, styles.navTextActive]}>My Orders</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="chat-bubble" size={24} color={COLORS.muted} />
                    <Text style={styles.navText}>Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="person" size={24} color={COLORS.muted} />
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: COLORS.background,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabsWrapper: {
        backgroundColor: COLORS.background,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    tabsContainer: {
        backgroundColor: COLORS.background,
    },
    tabsContent: {
        paddingHorizontal: 16,
        gap: 24,
    },
    tabItem: {
        paddingVertical: 8,
        paddingBottom: 12,
        position: 'relative',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textSecondary,
    },
    tabTextActive: {
        color: COLORS.textPrimary,
    },
    tabIndicator: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 3,
        backgroundColor: 'transparent',
    },
    tabIndicatorActive: {
        backgroundColor: COLORS.primary,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 96,
        gap: 16,
    },
    orderCard: {
        backgroundColor: COLORS.white,
        borderRadius: 18,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    orderId: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    orderDate: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 9999,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '800',
    },
    timerSection: {
        alignItems: 'center',
        marginVertical: 16,
    },
    timerLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: COLORS.muted,
        marginBottom: 4,
    },
    timerValue: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.primary,
    },
    dashedDivider: {
        height: 1,
        backgroundColor: 'transparent',
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginVertical: 16,
    },
    locationSection: {
        gap: 12,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
    },
    locationText: {
        flex: 1,
        paddingTop: 2,
    },
    locationName: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    locationAddress: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    earningRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    earningLabel: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textSecondary,
    },
    earningValue: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    cancelReasonBox: {
        backgroundColor: '#FEE2E2',
        borderRadius: 12,
        padding: 12,
        marginTop: 12,
    },
    cancelReasonText: {
        fontSize: 14,
        fontWeight: '800',
        color: '#B91C1C',
    },
    cancelReasonLabel: {
        fontWeight: '800',
    },
    actionsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 16,
    },
    rejectButton: {
        flex: 1,
        height: 40,
        borderRadius: 9999,
        borderWidth: 1,
        borderColor: COLORS.muted,
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    rejectButtonText: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.muted,
    },
    acceptButton: {
        flex: 1,
        height: 40,
        borderRadius: 9999,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    acceptButtonText: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.white,
    },
    primaryButtonFull: {
        flex: 1,
        height: 40,
        borderRadius: 9999,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryButtonText: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.white,
    },
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        paddingVertical: 12,
        paddingHorizontal: 8,
        height: 80,
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },
    navText: {
        fontSize: 12,
        fontWeight: '800',
        color: COLORS.muted,
    },
    navTextActive: {
        color: COLORS.primary,
    },
});

export default MyOrdersScreen;