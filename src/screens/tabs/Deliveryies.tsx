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

const MyOrdersScreen = () => {
    const [activeTab, setActiveTab] = useState('All');

    const tabs = ['All', 'Pending', 'Active', 'Delivered', 'Cancelled'];

    // Mock orders with refined data
    const orders = [
        {
            id: '12345',
            date: 'Today, 02:30 PM',
            status: 'Pending',
            statusColor: '#F59E0B',
            vendor: 'Fresh Meats',
            vendorAddress: '123 Market St, Metrovillle',
            customer: 'Jane Doe',
            customerAddress: '456 Home Ave, Suburbia',
            earning: '₹120',
            actions: ['reject', 'accept'],
        },
        {
            id: '12332',
            date: 'Today, 02:15 PM',
            status: 'Accepted',
            statusColor: '#8719C6',
            vendor: 'The Butcher Shop',
            vendorAddress: '789 Commerce Rd, Downtown',
            customer: 'John Smith',
            customerAddress: '101 Residential Blvd, Uptown',
            timer: '08:32',
            actions: ['navigate'],
        },
        {
            id: '12210',
            date: 'Today, 01:50 PM',
            status: 'In Transit',
            statusColor: '#10B981',
            vendor: 'Quality Cuts',
            vendorAddress: '555 Downtown Ave, City Center',
            customer: 'Emily White',
            customerAddress: '222 Suburb Ln, Westside',
            actions: ['delivered'],
        },
        {
            id: '12109',
            date: 'May 21, 04:30 PM',
            status: 'Delivered',
            statusColor: '#6B7280',
            vendor: 'Meat Masters',
            vendorAddress: '321 Butcher Ln, Old Town',
            customer: 'Sarah Jones',
            customerAddress: '987 Residence St, East End',
            earning: '₹145',
            actions: [],
        },
    ];

    const filteredOrders = activeTab === 'All' 
        ? orders 
        : orders.filter(o => {
            if (activeTab === 'Active') return ['Accepted', 'In Transit', 'Picked Up'].includes(o.status);
            return o.status === activeTab;
        });

    return (
        <SafeAreaView style={styles.container} edges={['top']}>

            {/* Premium Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerSubtitle}>History & Active</Text>
                    <Text style={styles.headerTitle}>Deliveries</Text>
                </View>
                <TouchableOpacity style={styles.filterButton}>
                    <MaterialCommunityIcons name="filter-variant" size={24} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            {/* Segmented Control - Pill Design */}
            <View style={styles.tabWrapper}>
                <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.tabContent}
                >
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[
                                styles.tabItem,
                                activeTab === tab && styles.tabItemActive,
                            ]}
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
                {filteredOrders.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <View style={styles.emptyIconCircle}>
                            <MaterialCommunityIcons name="package-variant" size={48} color={COLORS.muted} />
                        </View>
                        <Text style={styles.emptyTitle}>No {activeTab} Orders</Text>
                        <Text style={styles.emptyDesc}>When you accept or complete a delivery, it will appear here.</Text>
                    </View>
                ) : (
                    filteredOrders.map((order) => (
                        <View key={order.id} style={styles.orderCard}>
                            {/* Card Header */}
                            <View style={styles.cardTop}>
                                <View style={styles.orderIdentity}>
                                    <Text style={styles.orderIdText}>#{order.id}</Text>
                                    <Text style={styles.orderDate}>{order.date}</Text>
                                </View>
                                <View style={[styles.statusTag, { backgroundColor: order.statusColor + '15' }]}>
                                    <Text style={[styles.statusTagText, { color: order.statusColor }]}>
                                        {order.status.toUpperCase()}
                                    </Text>
                                </View>
                            </View>

                            {/* Center Section: Timeline Style */}
                            <View style={styles.routingArea}>
                                <View style={styles.routingVisual}>
                                    <View style={[styles.routeDot, { backgroundColor: COLORS.primary }]} />
                                    <View style={styles.routeLine} />
                                    <View style={[styles.routeDot, { backgroundColor: COLORS.highlight, borderRadius: 2 }]} />
                                </View>
                                
                                <View style={styles.routeDetails}>
                                    <View style={styles.stopInfo}>
                                        <Text style={styles.stopName}>{order.vendor}</Text>
                                        <Text style={styles.stopAddress} numberOfLines={1}>{order.vendorAddress}</Text>
                                    </View>
                                    <View style={{ height: 20 }} />
                                    <View style={styles.stopInfo}>
                                        <Text style={styles.stopName}>{order.customer}</Text>
                                        <Text style={styles.stopAddress} numberOfLines={1}>{order.customerAddress}</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.divider} />

                            {/* Footer & Actions */}
                            <View style={styles.cardFooter}>
                                <View style={styles.footerInfo}>
                                    <Text style={styles.infoLabel}>EARNING</Text>
                                    <Text style={styles.infoVal}>{order.earning || '--'}</Text>
                                </View>

                                <View style={styles.actionsBox}>
                                    {order.actions.includes('reject') && (
                                        <TouchableOpacity style={styles.btnSecondary}>
                                            <Text style={styles.btnSecondaryText}>Skip</Text>
                                        </TouchableOpacity>
                                    )}
                                    {order.actions.includes('accept') && (
                                        <TouchableOpacity style={styles.btnPrimary}>
                                            <Text style={styles.btnPrimaryText}>Accept</Text>
                                        </TouchableOpacity>
                                    )}
                                    {order.actions.includes('navigate') && (
                                        <TouchableOpacity style={styles.btnPrimaryFull}>
                                            <MaterialIcons name="navigation" size={18} color="#fff" />
                                            <Text style={styles.btnPrimaryText}>Navigate</Text>
                                        </TouchableOpacity>
                                    )}
                                    {order.actions.includes('delivered') && (
                                        <TouchableOpacity style={[styles.btnPrimaryFull, { backgroundColor: '#10B981' }]}>
                                            <MaterialIcons name="check-circle" size={18} color="#fff" />
                                            <Text style={styles.btnPrimaryText}>Complete</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        </View>
                    ))
                )}
                
                <View style={{ height: 100 }} />
            </ScrollView>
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
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    headerSubtitle: {
        fontSize: 12,
        color: COLORS.muted,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginTop: 2,
    },
    filterButton: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    tabWrapper: {
        marginBottom: 10,
    },
    tabContent: {
        paddingHorizontal: 20,
        paddingVertical: 5,
        gap: 10,
    },
    tabItem: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 15,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    tabItemActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    tabText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.muted,
    },
    tabTextActive: {
        color: '#fff',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },

    // Order Card
    orderCard: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f5f5f5',
    },
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    orderIdentity: {
        flex: 1,
    },
    orderIdText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    orderDate: {
        fontSize: 12,
        color: COLORS.muted,
        marginTop: 2,
        fontWeight: '600',
    },
    statusTag: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
    },
    statusTagText: {
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 0.5,
    },

    // Routing Visuals
    routingArea: {
        flexDirection: 'row',
        marginBottom: 25,
    },
    routingVisual: {
        width: 20,
        alignItems: 'center',
        paddingTop: 5,
    },
    routeDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    routeLine: {
        width: 2,
        height: 48,
        backgroundColor: '#f0f0f0',
        marginVertical: 4,
    },
    routeDetails: {
        flex: 1,
        paddingLeft: 15,
    },
    stopInfo: {
        justifyContent: 'center',
    },
    stopName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    stopAddress: {
        fontSize: 12,
        color: COLORS.muted,
        marginTop: 2,
    },

    divider: {
        height: 1,
        backgroundColor: '#f5f5f5',
        marginBottom: 20,
    },

    // Footer
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    footerInfo: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 10,
        color: COLORS.muted,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    infoVal: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginTop: 2,
    },
    actionsBox: {
        flexDirection: 'row',
        gap: 10,
    },
    btnPrimary: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
    },
    btnPrimaryFull: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    btnPrimaryText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    btnSecondary: {
        backgroundColor: COLORS.secondary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
    },
    btnSecondaryText: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: 'bold',
    },

    // Empty State
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 80,
    },
    emptyIconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    emptyDesc: {
        fontSize: 14,
        color: COLORS.muted,
        textAlign: 'center',
        marginTop: 10,
        paddingHorizontal: 40,
        lineHeight: 20,
    },
});

export default MyOrdersScreen;