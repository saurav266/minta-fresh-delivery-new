import React from 'react';
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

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

const OrderDetails: React.FC = () => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
            <ScrollView contentContainerStyle={styles.content}>
                {/* Top App Bar */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.backButton}>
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
                            <Text style={styles.value}>#123-456-789</Text>
                        </View>
                        <View style={styles.headerItem}>
                            <Text style={styles.label}>Placed On</Text>
                            <Text style={styles.value}>Oct 26, 2:40 PM</Text>
                        </View>
                    </View>
                    <View style={styles.headerRow}>
                        <View style={[styles.headerItem, styles.headerItemBottomRow, styles.headerItemLastInRow]}>
                            <Text style={styles.label}>Payment</Text>
                            <Text style={styles.value}>Paid Online</Text>
                        </View>
                        <View style={[styles.headerItem, styles.headerItemBottomRow]}>
                            <Text style={styles.label}>Status</Text>
                            <View style={styles.statusBadge}>
                                <Text style={styles.statusText}>In Transit</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Delivery Progress Timeline */}
                <Text style={styles.sectionTitle}>Delivery Progress</Text>
                <View style={styles.timelineContainer}>
                    <View style={styles.timeline}>
                        <View style={styles.timelineStep}>
                            <View style={[styles.timelineCircle, styles.circleCompleted]}>
                                <Icon name="check" size={16} color="#ffffff" />
                            </View>
                            <Text style={styles.stepLabel}>Accepted</Text>
                        </View>
                        <View style={[styles.timelineLine, { marginHorizontal: 0 }]} />
                        <View style={styles.timelineStep}>
                            <View style={[styles.timelineCircle, styles.circleCompleted]}>
                                <Icon name="check" size={16} color="#ffffff" />
                            </View>
                            <Text style={styles.stepLabel}>Picked Up</Text>
                        </View>
                        <View style={[styles.timelineLine, styles.timelineLineCurrent, { marginHorizontal: 0 }]} />
                        <View style={styles.timelineStep}>
                            <View style={[styles.timelineCircle, styles.circleCurrent, styles.circleRing]}>
                                <Icon name="local-shipping" size={16} color="#ffffff" />
                            </View>
                            <Text style={[styles.stepLabel, styles.stepLabelCurrent]}>In Transit</Text>
                        </View>
                        <View style={[styles.timelineLine, styles.timelineLineUpcoming, { marginHorizontal: 0 }]} />
                        <View style={styles.timelineStep}>
                            <View style={[styles.timelineCircle, styles.circleUpcoming, { opacity: 0.5 }]}>
                                <Icon name="home" size={16} color="#4a4a4a" />
                            </View>
                            <Text style={[styles.stepLabel, { opacity: 0.5 }]}>Delivered</Text>
                        </View>
                    </View>
                </View>

                {/* Pickup Location Card */}
                <View style={styles.locationCard}>
                    <View style={{ padding: 16 }}>
                        <Text style={styles.locationHeader}>Pickup Location</Text>
                        <Text style={styles.locationName}>City Fresh Meats</Text>
                        <View>
                            <Text style={styles.locationAddress}>123 Market Street, Downtown, Cityville, 12345</Text>
                            <Text style={styles.locationSubtext}>2.1 km away</Text>
                        </View>
                    </View>
                    <View style={styles.actionButtons}>
                        <TouchableOpacity style={styles.actionButton}>
                            <Icon name="call" size={20} color="#8819c8" />
                            <Text style={styles.actionButtonText}>Call Vendor</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionButton, styles.actionButtonPrimary]}>
                            <Icon name="navigation" size={20} color="#ffffff" />
                            <Text style={[styles.actionButtonText, styles.actionButtonTextPrimary]}>Navigate</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Delivery Location Card */}
                <View style={styles.locationCard}>
                    <View style={{ padding: 16 }}>
                        <Text style={styles.locationHeader}>Delivery Location</Text>
                        <Text style={styles.locationName}>Jane Doe</Text>
                        <View>
                            <Text style={styles.locationAddress}>456 Resident Avenue, Suburbia, Cityville, 67890</Text>
                            <Text style={styles.locationSubtext}>Est. Delivery: 3:15 PM</Text>
                        </View>
                    </View>
                    <View style={styles.actionButtons}>
                        <TouchableOpacity style={styles.actionButton}>
                            <Icon name="call" size={20} color="#8819c8" />
                            <Text style={styles.actionButtonText}>Call Customer</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionButton, styles.actionButtonPrimary]}>
                            <Icon name="navigation" size={20} color="#ffffff" />
                            <Text style={[styles.actionButtonText, styles.actionButtonTextPrimary]}>Navigate</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Items Section */}
                <Text style={styles.sectionTitle}>Items</Text>
                <View style={styles.itemsSection}>
                    <View style={styles.itemRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemName}>Chicken Curry Cut</Text>
                            <Text style={styles.itemQty}>Qty: 1 kg</Text>
                        </View>
                        <Text style={styles.itemPrice}>$15.00</Text>
                    </View>
                    <View style={[styles.itemRow, styles.itemRowLast]}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemName}>Mutton Keema</Text>
                            <Text style={styles.itemQty}>Qty: 500 g</Text>
                        </View>
                        <Text style={styles.itemPrice}>$12.50</Text>
                    </View>
                </View>

                {/* Amount Summary */}
                <Text style={styles.sectionTitle}>Amount Summary</Text>
                <View style={styles.summarySection}>
                    <View style={styles.summaryRow}>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Item Total</Text>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>$27.50</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Delivery Fee</Text>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>$5.00</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Taxes & Charges</Text>
                        <Text style={{ fontSize: 14, color: '#4a4a4a' }}>$2.50</Text>
                    </View>
                    <View style={styles.summaryDivider} />
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryTotal}>Total Payable</Text>
                        <Text style={styles.summaryTotal}>$35.00</Text>
                    </View>
                    <View style={styles.earningsBox}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.earningsText}>Your Earnings</Text>
                            <Text style={styles.earningsText}>$4.50</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Sticky Bottom Action Bar */}
            <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.deliverButton}>
                    <Text style={styles.deliverText}>Mark as Delivered</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default OrderDetails;