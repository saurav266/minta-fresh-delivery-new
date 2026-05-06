import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Dimensions,
    RefreshControl,
    ActivityIndicator,
    Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../themes/theme';
import { useDeliveryAssignments, useDeliveryBroadcastedOrders } from '../../api/hooks/useOrder';
import { OrderStatus, BroadcastStatus } from '../../types/order.types';
import { AcceptOrderButton, RejectOrderButton } from '../../components/order/order.action';
import { format, startOfDay, endOfDay, subDays, startOfMonth } from 'date-fns';
import { parseToDecimal } from '../../utils/utils';

const { width } = Dimensions.get('window');

const DeliveryiesScreen = () => {
    const [activeTab, setActiveTab] = useState('Ongoing');
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const tabs = ['New', 'Ongoing', 'Upcoming', 'Past Orders'];

    const datePresets = [
        { label: 'Today', getValue: () => ({ start: startOfDay(new Date()), end: endOfDay(new Date()) }) },
        { label: 'Yesterday', getValue: () => ({ start: startOfDay(subDays(new Date(), 1)), end: endOfDay(subDays(new Date(), 1)) }) },
        { label: 'Last 7 Days', getValue: () => ({ start: startOfDay(subDays(new Date(), 6)), end: endOfDay(new Date()) }) },
        { label: 'Last 30 Days', getValue: () => ({ start: startOfDay(subDays(new Date(), 29)), end: endOfDay(new Date()) }) },
        { label: 'This Month', getValue: () => ({ start: startOfMonth(new Date()), end: endOfDay(new Date()) }) },
    ];

    // Fetch assignments with infinite query
    const { 
        data: assignmentsData, 
        isLoading: isAssignmentsLoading, 
        isFetching: isAssignmentsFetching, 
        refetch: refetchAssignments, 
        hasNextPage: hasNextPageAssignments, 
        fetchNextPage: fetchNextPageAssignments, 
        isFetchingNextPage: isFetchingNextPageAssignments 
    } = useDeliveryAssignments({
        startDate: startDate?.toISOString(),
        endDate: endDate?.toISOString(),
    });

    // Fetch broadcasts for "New" tab
    const {
        data: broadcastsData,
        isLoading: isBroadcastsLoading,
        isFetching: isBroadcastsFetching,
        refetch: refetchBroadcasts,
        hasNextPage: hasNextPageBroadcasts,
        fetchNextPage: fetchNextPageBroadcasts,
        isFetchingNextPage: isFetchingNextPageBroadcasts
    } = useDeliveryBroadcastedOrders({
        broadcastStatus: BroadcastStatus.PENDING,
    });

    const isLoading = activeTab === 'New' ? isBroadcastsLoading : isAssignmentsLoading;
    const isFetching = activeTab === 'New' ? isBroadcastsFetching : isAssignmentsFetching;
    const isFetchingNextPage = activeTab === 'New' ? isFetchingNextPageBroadcasts : isFetchingNextPageAssignments;
    const hasNextPage = activeTab === 'New' ? hasNextPageBroadcasts : hasNextPageAssignments;

    const refetch = () => {
        if (activeTab === 'New') refetchBroadcasts();
        else refetchAssignments();
    };

    const fetchNextPage = () => {
        if (activeTab === 'New') fetchNextPageBroadcasts();
        else fetchNextPageAssignments();
    };

    // Flatten data
    const allAssignments = assignmentsData?.pages.flatMap(page => page.data.assignments) || [];
    const allBroadcasts = broadcastsData?.pages.flatMap(page => page.data.broadcasts) || [];

    // Filter assignments based on active tab
    const getFilteredItems = () => {
        if (activeTab === 'New') return allBroadcasts;
        
        return allAssignments.filter(assignment => {
            const status = assignment.order.status;
            if (activeTab === 'Ongoing') {
                return status === OrderStatus.OUT_FOR_DELIVERY;
            }
            if (activeTab === 'Upcoming') {
                return status === OrderStatus.PREPARING || status === OrderStatus.READY_FOR_PICKUP;
            }
            if (activeTab === 'Past Orders') {
                return [OrderStatus.DELIVERED, OrderStatus.CANCELLED, OrderStatus.REFUNDED].includes(status);
            }
            return false;
        });
    };

    const filteredItems = getFilteredItems();

    const getStatusColor = (status: OrderStatus) => {
        switch (status) {
            case OrderStatus.OUT_FOR_DELIVERY: return '#3B82F6'; // Blue
            case OrderStatus.READY_FOR_PICKUP: return '#F59E0B'; // Amber
            case OrderStatus.PREPARING: return '#8B5CF6'; // Purple
            case OrderStatus.DELIVERED: return '#10B981'; // Green
            case OrderStatus.CANCELLED: return '#EF4444'; // Red
            case OrderStatus.REFUNDED: return '#6B7280'; // Gray
            default: return COLORS.muted;
        }
    };

    const renderOrderCard = (item: any) => {
        // Handle both Assignment and Broadcast types
        const isBroadcast = activeTab === 'New';
        const order = item.order;
        const vendor = order.orderVendorAssignments?.vendor;
        const statusColor = getStatusColor(order.status);
        const notifiedAt = isBroadcast ? item.notifiedAt : order.createdAt;

        return (
            <View key={item.id} style={styles.card}>
                <TouchableOpacity activeOpacity={0.9}>
                    {/* Card Header: Order ID & Status */}
                    <View style={styles.cardHeader}>
                        <View style={styles.idBadge}>
                            <Text style={styles.idText}>#{order.orderNumber}</Text>
                            <View style={styles.dot} />
                            <Text style={styles.timeText}>
                                {format(new Date(notifiedAt), 'hh:mm aa')}
                            </Text>
                        </View>
                        <View style={[styles.statusPill, { backgroundColor: statusColor + '15' }]}>
                            <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                            <Text style={[styles.statusLabel, { color: statusColor }]}>
                                {isBroadcast ? 'NEW REQUEST' : order.status.replace(/_/g, ' ')}
                            </Text>
                        </View>
                    </View>

                    {/* Logistics: Journey Visual */}
                    <View style={styles.journey}>
                        <View style={styles.journeyLineWrap}>
                            <View style={styles.pickDot} />
                            <View style={styles.dottedLine} />
                            <View style={styles.dropSquare} />
                        </View>
                        
                        <View style={styles.journeyDetails}>
                            <View style={styles.stop}>
                                <Text style={styles.stopType}>PICKUP</Text>
                                <Text style={styles.stopName}>{vendor?.shopName || 'Minta Fresh Vendor'}</Text>
                                <Text style={styles.stopLoc} numberOfLines={1}>{vendor?.mainAddress || vendor?.address || 'Address not available'}</Text>
                            </View>
                            
                            <View style={styles.stop}>
                                <Text style={styles.stopType}>DROP</Text>
                                <Text style={styles.stopName}>{order.address?.receiverName || 'Customer'}</Text>
                                <Text style={styles.stopLoc} numberOfLines={1}>{order.address?.mainAddress || 'Address not available'}</Text>
                            </View>
                        </View>
                    </View>

                    {/* Stats Row */}
                    <View style={styles.statsRow}>
                        <View style={styles.stat}>
                            <MaterialCommunityIcons name="package-variant" size={16} color={COLORS.muted} />
                            <Text style={styles.statText}>{order.items?.length || 0} Items</Text>
                        </View>
                        <View style={[styles.stat, styles.earningStat]}>
                            <Text style={styles.earningLabel}>Order Value</Text>
                            <Text style={styles.earningValue}>₹{parseToDecimal(order.subtotal)}</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                {isBroadcast && (
                    <View style={styles.actionRow}>
                        <View style={{ flex: 1 }}>
                            <RejectOrderButton orderId={item.orderId} />
                        </View>
                        <View style={{ flex: 1, alignItems: 'flex-end' }}>
                            <AcceptOrderButton orderId={item.orderId} />
                        </View>
                    </View>
                )}
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            {/* Uber-style Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerSubtitle}>DELIVERY LOGS</Text>
                    <Text style={styles.headerTitle}>My Deliveries</Text>
                </View>
                <TouchableOpacity style={styles.iconCircle} onPress={() => refetch()}>
                    <MaterialCommunityIcons name="refresh" size={22} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            {/* Clean Tab Bar */}
            <View style={styles.tabContainer}>
                <View style={styles.tabContent}>
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text style={[styles.tabLabel, activeTab === tab && styles.tabLabelActive]}>
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
                
                {/* Date Filter Row for Past Orders */}
                {activeTab === 'Past Orders' && (
                    <View style={styles.filterContainer}>
                        <TouchableOpacity 
                            style={[styles.filterBtn, (startDate || endDate) && styles.filterBtnActive]}
                            onPress={() => setIsFilterModalVisible(true)}
                        >
                            <MaterialCommunityIcons 
                                name="calendar-range" 
                                size={18} 
                                color={startDate || endDate ? '#fff' : COLORS.primary} 
                            />
                            <Text style={[styles.filterBtnText, (startDate || endDate) && styles.filterBtnTextActive]}>
                                {startDate && endDate 
                                    ? `${format(startDate, 'MMM dd')} - ${format(endDate, 'MMM dd')}`
                                    : 'Filter by Date'}
                            </Text>
                        </TouchableOpacity>
                        
                        {(startDate || endDate) && (
                            <TouchableOpacity 
                                style={styles.clearFilterBtn}
                                onPress={() => { setStartDate(null); setEndDate(null); }}
                            >
                                <MaterialCommunityIcons name="close-circle" size={20} color={COLORS.muted} />
                            </TouchableOpacity>
                        )}
                    </View>
                )}
            </View>

            {/* Orders Feed */}
            {isLoading ? (
                <View style={styles.loadingWrap}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            ) : (
                <ScrollView
                    style={styles.feed}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.feedContent}
                    refreshControl={
                        <RefreshControl refreshing={isFetching && !isFetchingNextPage} onRefresh={refetch} />
                    }
                    onScroll={({ nativeEvent }) => {
                        const { layoutMeasurement, contentOffset, contentSize } = nativeEvent;
                        const isCloseToBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 50;
                        if (isCloseToBottom && hasNextPage && !isFetchingNextPage) {
                            fetchNextPage();
                        }
                    }}
                    scrollEventThrottle={400}
                >
                    {filteredItems.length === 0 ? (
                        <View style={styles.emptyWrap}>
                            <MaterialCommunityIcons name="clipboard-text-outline" size={60} color="#E2E8F0" />
                            <Text style={styles.emptyTitle}>No {activeTab} Orders</Text>
                            <Text style={styles.emptySub}>Your {activeTab.toLowerCase()} orders will be listed here.</Text>
                        </View>
                    ) : (
                        filteredItems.map(renderOrderCard)
                    )}
                    
                    {isFetchingNextPage && (
                        <View style={{ paddingVertical: 20 }}>
                            <ActivityIndicator size="small" color={COLORS.primary} />
                        </View>
                    )}
                    
                    <View style={{ height: 100 }} />
                </ScrollView>
            )}

            {/* Date Filter Modal */}
            <Modal
                visible={isFilterModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setIsFilterModalVisible(false)}
            >
                <TouchableOpacity 
                    style={styles.modalOverlay} 
                    activeOpacity={1} 
                    onPress={() => setIsFilterModalVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Select Date Range</Text>
                            <TouchableOpacity onPress={() => setIsFilterModalVisible(false)}>
                                <MaterialCommunityIcons name="close" size={24} color={COLORS.textPrimary} />
                            </TouchableOpacity>
                        </View>
                        
                        <View style={styles.presetsGrid}>
                            {datePresets.map((preset) => (
                                <TouchableOpacity
                                    key={preset.label}
                                    style={styles.presetItem}
                                    onPress={() => {
                                        const { start, end } = preset.getValue();
                                        setStartDate(start);
                                        setEndDate(end);
                                        setIsFilterModalVisible(false);
                                    }}
                                >
                                    <View style={styles.presetIcon}>
                                        <MaterialCommunityIcons name="calendar-check" size={20} color={COLORS.primary} />
                                    </View>
                                    <Text style={styles.presetLabel}>{preset.label}</Text>
                                    <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.muted} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </TouchableOpacity>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 15,
        backgroundColor: '#fff',
    },
    headerSubtitle: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.muted,
        letterSpacing: 1.5,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginTop: 4,
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabContainer: {
        backgroundColor: '#fff',
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    tabContent: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 12,
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    filterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        gap: 10,
    },
    filterBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
        gap: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    filterBtnActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    filterBtnText: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    filterBtnTextActive: {
        color: '#fff',
    },
    clearFilterBtn: {
        padding: 4,
    },
    tabBtn: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
    },
    tabBtnActive: {
        backgroundColor: COLORS.primary,
    },
    tabLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.muted,
    },
    tabLabelActive: {
        color: '#fff',
    },
    feed: {
        flex: 1,
    },
    feedContent: {
        padding: 20,
    },
    loadingWrap: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 10,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    idBadge: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    idText: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#CBD5E1',
        marginHorizontal: 8,
    },
    timeText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.muted,
    },
    statusPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    statusLabel: {
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
    },
    journey: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    journeyLineWrap: {
        width: 20,
        alignItems: 'center',
        paddingTop: 6,
    },
    pickDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: COLORS.primary,
        backgroundColor: '#fff',
    },
    dottedLine: {
        width: 1,
        height: 45,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderStyle: 'dashed',
        marginVertical: 4,
    },
    dropSquare: {
        width: 10,
        height: 10,
        backgroundColor: '#000',
    },
    journeyDetails: {
        flex: 1,
        paddingLeft: 16,
        gap: 20,
    },
    stop: {
        justifyContent: 'center',
    },
    stopType: {
        fontSize: 9,
        fontWeight: '900',
        color: COLORS.muted,
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    stopName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    stopLoc: {
        fontSize: 12,
        color: COLORS.muted,
        marginTop: 2,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingTop: 16,
        gap: 16,
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    statText: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    earningStat: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    earningLabel: {
        fontSize: 11,
        color: COLORS.muted,
        fontWeight: '700',
        marginRight: 6,
    },
    earningValue: {
        fontSize: 18,
        fontWeight: '900',
        color: COLORS.primary,
    },
    emptyWrap: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginTop: 20,
    },
    emptySub: {
        fontSize: 14,
        color: COLORS.muted,
        marginTop: 8,
        textAlign: 'center',
        paddingHorizontal: 40,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 24,
        minHeight: 400,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    presetsGrid: {
        gap: 12,
    },
    presetItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        padding: 16,
        borderRadius: 16,
        gap: 12,
    },
    presetIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    presetLabel: {
        flex: 1,
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    actionRow: {
        flexDirection: 'row',
        marginTop: 20,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        alignItems: 'center',
    },
});

export default DeliveryiesScreen;