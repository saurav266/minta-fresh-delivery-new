import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../themes/theme';

const { width } = Dimensions.get('window');

interface Order {
    id: string;
    date: string;
    status: string;
    statusColor: string;
    vendor: string;
    vendorAddress: string;
    customer: string;
    customerAddress: string;
    earning?: string;
    distance: string;
    time?: string;
    actions: string[];
}

const MyOrdersScreen = () => {
    const [activeTab, setActiveTab] = useState('All');
    const tabs = ['All', 'Pending', 'Active', 'Delivered', 'Cancelled'];

    // Mock orders with realistic logistics data
    const orders: Order[] = [
        {
            id: 'ORD-82931',
            date: 'Today, 02:30 PM',
            status: 'Pending',
            statusColor: '#EF4444',
            vendor: 'Prime Fresh Meats',
            vendorAddress: 'Block A, Market Street, Ranchi',
            customer: 'Aditya Singh',
            customerAddress: 'Flat 402, Green Valley Apartments',
            earning: '₹120',
            distance: '3.2 km',
            time: '12 mins',
            actions: ['reject', 'accept'] as string[],
        },
        {
            id: 'ORD-77210',
            date: 'Today, 02:15 PM',
            status: 'Picked Up',
            statusColor: '#F59E0B',
            vendor: 'The Urban Butcher',
            vendorAddress: 'Main Road, Hinoo, Ranchi',
            customer: 'Rohan Verma',
            customerAddress: 'House 12, Road No. 4, Bariatu',
            distance: '5.8 km',
            time: '22 mins',
            actions: ['navigate', 'delivered'] as string[],
        },
        {
            id: 'ORD-66102',
            date: 'Yesterday, 08:45 PM',
            status: 'Delivered',
            statusColor: '#10B981',
            vendor: 'Quality Cuts',
            vendorAddress: 'Piska More, Hehal, Ranchi',
            customer: 'Sania Mirza',
            customerAddress: 'Sector II, Dhurwa, Ranchi',
            earning: '₹145',
            distance: '4.5 km',
            actions: [] as string[],
        },
    ];

    const filteredOrders = activeTab === 'All' 
        ? orders 
        : orders.filter(o => {
            if (activeTab === 'Active') return ['Accepted', 'In Transit', 'Picked Up', 'Arrived'].includes(o.status);
            return o.status === activeTab;
        });

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            {/* Uber-style Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerSubtitle}>DELIVERY LOGS</Text>
                    <Text style={styles.headerTitle}>Daily Orders</Text>
                </View>
                <TouchableOpacity style={styles.iconCircle}>
                    <MaterialCommunityIcons name="calendar-month" size={22} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            {/* Clean Tab Bar */}
            <View style={styles.tabContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabContent}>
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
                </ScrollView>
            </View>

            {/* Orders Feed */}
            <ScrollView
                style={styles.feed}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.feedContent}
            >
                {filteredOrders.length === 0 ? (
                    <View style={styles.emptyWrap}>
                        <MaterialCommunityIcons name="clipboard-text-outline" size={60} color="#E2E8F0" />
                        <Text style={styles.emptyTitle}>No Orders Yet</Text>
                        <Text style={styles.emptySub}>Your {activeTab.toLowerCase()} orders will be listed here.</Text>
                    </View>
                ) : (
                    filteredOrders.map((order) => (
                        <TouchableOpacity key={order.id} style={styles.card} activeOpacity={0.9}>
                            {/* Card Header: Order ID & Status */}
                            <View style={styles.cardHeader}>
                                <View style={styles.idBadge}>
                                    <Text style={styles.idText}>{order.id}</Text>
                                    <View style={styles.dot} />
                                    <Text style={styles.timeText}>{order.date.split(',')[1].trim()}</Text>
                                </View>
                                <View style={[styles.statusPill, { backgroundColor: order.statusColor + '15' }]}>
                                    <View style={[styles.statusDot, { backgroundColor: order.statusColor }]} />
                                    <Text style={[styles.statusLabel, { color: order.statusColor }]}>{order.status}</Text>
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
                                        <Text style={styles.stopName}>{order.vendor}</Text>
                                        <Text style={styles.stopLoc} numberOfLines={1}>{order.vendorAddress}</Text>
                                    </View>
                                    
                                    <View style={styles.stop}>
                                        <Text style={styles.stopType}>DROP</Text>
                                        <Text style={styles.stopName}>{order.customer}</Text>
                                        <Text style={styles.stopLoc} numberOfLines={1}>{order.customerAddress}</Text>
                                    </View>
                                </View>
                            </View>

                            {/* Stats Row */}
                            <View style={styles.statsRow}>
                                <View style={styles.stat}>
                                    <MaterialCommunityIcons name="map-marker-distance" size={16} color={COLORS.muted} />
                                    <Text style={styles.statText}>{order.distance}</Text>
                                </View>
                                {order.time && (
                                    <View style={styles.stat}>
                                        <MaterialCommunityIcons name="clock-outline" size={16} color={COLORS.muted} />
                                        <Text style={styles.statText}>{order.time}</Text>
                                    </View>
                                )}
                                {order.earning && (
                                    <View style={[styles.stat, styles.earningStat]}>
                                        <Text style={styles.earningLabel}>Earned</Text>
                                        <Text style={styles.earningValue}>{order.earning}</Text>
                                    </View>
                                )}
                            </View>

                            {/* Actions */}
                            {order.actions.length > 0 && (
                                <View style={styles.actionGrid}>
                                    {order.actions.includes('reject') && (
                                        <TouchableOpacity style={styles.secondaryBtn}>
                                            <Text style={styles.secondaryBtnText}>Decline</Text>
                                        </TouchableOpacity>
                                    )}
                                    {order.actions.includes('accept') && (
                                        <TouchableOpacity style={styles.primaryBtn}>
                                            <Text style={styles.primaryBtnText}>Accept Order</Text>
                                        </TouchableOpacity>
                                    )}
                                    {order.actions.includes('navigate') && (
                                        <TouchableOpacity style={styles.activeBtn}>
                                            <MaterialIcons name="navigation" size={20} color="#fff" />
                                            <Text style={styles.activeBtnText}>Navigate</Text>
                                        </TouchableOpacity>
                                    )}
                                    {order.actions.includes('delivered') && (
                                        <TouchableOpacity style={[styles.activeBtn, { backgroundColor: '#10B981' }]}>
                                            <MaterialIcons name="check-circle" size={20} color="#fff" />
                                            <Text style={styles.activeBtnText}>Complete</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            )}
                        </TouchableOpacity>
                    ))
                )}
                <View style={{ height: 120 }} />
            </ScrollView>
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
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    tabContent: {
        paddingHorizontal: 20,
        gap: 12,
    },
    tabBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F1F5F9',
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
    actionGrid: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 12,
    },
    primaryBtn: {
        flex: 1,
        backgroundColor: COLORS.primary,
        height: 48,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: 'bold',
    },
    secondaryBtn: {
        paddingHorizontal: 24,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    secondaryBtnText: {
        color: '#64748B',
        fontSize: 15,
        fontWeight: 'bold',
    },
    activeBtn: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#000',
        height: 48,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    activeBtnText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: 'bold',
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
});

export default MyOrdersScreen;