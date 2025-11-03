import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Dimensions,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { COLORS } from "../../themes/theme";

const { width: screenWidth } = Dimensions.get("window");
const maxWidth = Math.min(screenWidth, 480);

const DeliveriesScreen = () => {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState("Upcoming");

    const tabs = ["Upcoming", "Ongoing", "Active", "Completed"];

    const renderUpcomingContent = () => (
        <View style={styles.content}>
            {/* Delivery Card 1 - Upcoming */}
            <View style={styles.deliveryCard}>
                {/* Card Header */}
                <View style={styles.cardHeader}>
                    <Text style={styles.orderId}>Order ID #A4E6-1</Text>
                    <Text style={styles.pickupTime}>Pickup by 12:45 PM</Text>
                </View>
                {/* Vendor Section */}
                <View style={[styles.section, styles.borderBottomLight]}>
                    <View style={styles.sectionLeft}>
                        <View style={[styles.iconContainer, styles.primaryIconBg]}>
                            <MaterialIcons name="storefront" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.vendorInfo}>
                            <Text style={styles.vendorName} numberOfLines={1}>The Pizza Palace</Text>
                            <Text style={styles.vendorAddress} numberOfLines={2}>123 Artisan Way, Gourmetville</Text>
                            <Text style={styles.vendorPhone} numberOfLines={2}>(555) 123-4567</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={[styles.callButton, styles.primaryBgLight]}>
                        <MaterialIcons name="phone" size={20} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>
                {/* Customer Section */}
                <View style={styles.section}>
                    <View style={styles.sectionLeft}>
                        <View style={[styles.iconContainer, styles.primaryIconBg]}>
                            <MaterialIcons name="person" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.vendorInfo}>
                            <Text style={styles.vendorName} numberOfLines={1}>Alex Johnson</Text>
                            <Text style={styles.vendorAddress} numberOfLines={2}>456 Residence Ave, Metro City</Text>
                            <Text style={styles.vendorPhone} numberOfLines={2}>(555) 987-6543</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={[styles.callButton, styles.primaryBgLight]}>
                        <MaterialIcons name="phone" size={20} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>
                {/* Order Summary */}
                <View style={[styles.orderSummary, styles.borderTopLight]}>
                    <MaterialIcons name="receipt-long" size={20} color={COLORS.textSecondary} />
                    <Text style={styles.orderItems}>3 items: Pepperoni Pizza, Caesar Salad, Garlic Bread</Text>
                </View>
            </View>
            {/* Delivery Card 2 - Upcoming */}
            <View style={styles.deliveryCard}>
                {/* Card Header */}
                <View style={styles.cardHeader}>
                    <Text style={styles.orderId}>Order ID #B9D2-7</Text>
                    <Text style={styles.pickupTime}>Pickup by 1:15 PM</Text>
                </View>
                {/* Vendor Section */}
                <View style={[styles.section, styles.borderBottomLight]}>
                    <View style={styles.sectionLeft}>
                        <View style={[styles.iconContainer, styles.primaryIconBg]}>
                            <MaterialIcons name="storefront" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.vendorInfo}>
                            <Text style={styles.vendorName} numberOfLines={1}>Burger Barn</Text>
                            <Text style={styles.vendorAddress} numberOfLines={2}>789 Fast Food Ln, Quicksville</Text>
                            <Text style={styles.vendorPhone} numberOfLines={2}>(555) 234-5678</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={[styles.callButton, styles.primaryBgLight]}>
                        <MaterialIcons name="phone" size={20} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>
                {/* Customer Section */}
                <View style={styles.section}>
                    <View style={styles.sectionLeft}>
                        <View style={[styles.iconContainer, styles.primaryIconBg]}>
                            <MaterialIcons name="person" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.vendorInfo}>
                            <Text style={styles.vendorName} numberOfLines={1}>Samantha Bee</Text>
                            <Text style={styles.vendorAddress} numberOfLines={2}>101 Suburbia Dr, Pleasantown</Text>
                            <Text style={styles.vendorPhone} numberOfLines={2}>(555) 876-5432</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={[styles.callButton, styles.primaryBgLight]}>
                        <MaterialIcons name="phone" size={20} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>
                {/* Order Summary */}
                <View style={[styles.orderSummary, styles.borderTopLight]}>
                    <MaterialIcons name="receipt-long" size={20} color={COLORS.textSecondary} />
                    <Text style={styles.orderItems}>2 items: Classic Burger, Fries</Text>
                </View>
            </View>
            {/* Empty State */}
            <View style={styles.emptyState}>
                <View style={[styles.emptyIconContainer, styles.primaryBgLight]}>
                    <MaterialIcons name="inbox" size={32} color={COLORS.primary} />
                </View>
                <Text style={styles.emptyTitle}>No upcoming orders</Text>
                <Text style={styles.emptySubtitle}>When you have a new delivery assigned, it will appear here.</Text>
            </View>
        </View>
    );

    const renderOngoingContent = () => (
        <View style={styles.content}>
            {/* Similar to Active's Picked Up card, adapted for Ongoing */}
            <View style={styles.activeDeliveryCard}>
                {/* Card Header */}
                <View style={styles.activeCardHeader}>
                    <View>
                        <Text style={styles.activeOrderId}>Order #GH67890</Text>
                        <Text style={styles.activeEstDelivery}>Est. Delivery: 1:15 PM</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: 'rgba(251, 191, 36, 0.2)' }]}>
                        <Text style={[styles.statusText, { color: '#f59e0b' }]}>Picked Up</Text>
                    </View>
                </View>
                {/* Divider */}
                <View style={styles.divider} />
                {/* Pickup Section */}
                <View style={styles.activeSection}>
                    <View style={[styles.activeIconContainer, styles.primaryIconBg]}>
                        <MaterialIcons name="storefront" size={20} color={COLORS.primary} />
                    </View>
                    <View style={styles.activeDetails}>
                        <Text style={styles.activeTitle}>Pickup: Sushi Palace</Text>
                        <Text style={styles.activeSubtitle}>789 Sushi Blvd, Cityburg</Text>
                    </View>
                    <TouchableOpacity style={styles.phoneButton}>
                        <MaterialIcons name="phone" size={24} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                </View>
                {/* Drop-off Section */}
                <View style={styles.activeSection}>
                    <View style={[styles.activeIconContainer, styles.primaryIconBg]}>
                        <MaterialIcons name="person" size={20} color={COLORS.primary} />
                    </View>
                    <View style={styles.activeDetails}>
                        <Text style={styles.activeTitle}>Drop-off: John Smith</Text>
                        <Text style={styles.activeSubtitle}>101 Appt. Way, Metroville</Text>
                    </View>
                    <TouchableOpacity style={styles.phoneButton}>
                        <MaterialIcons name="phone" size={24} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                </View>
                {/* Order Details */}
                <View style={styles.orderDetailsContainer}>
                    <View style={[styles.orderDetailsIcon, styles.primaryIconBg]}>
                        <MaterialIcons name="receipt-long" size={24} color={COLORS.primary} />
                    </View>
                    <Text style={styles.orderDetailsText} numberOfLines={1}>3 items: Dragon Roll, Miso Soup...</Text>
                </View>
                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.navigateButton}>
                        <MaterialIcons name="near-me" size={20} color={COLORS.primary} />
                        <Text style={styles.buttonText}>Navigate</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.markDeliveredButton}>
                        <MaterialIcons name="task-alt" size={20} color={COLORS.white} />
                        <Text style={[styles.buttonText, { color: COLORS.white }]}>Mark Delivered</Text>
                    </TouchableOpacity>
                </View>
            </View>
            {/* Empty State if needed */}
            <View style={styles.emptyState}>
                <View style={[styles.emptyIconContainer, styles.primaryBgLight]}>
                    <MaterialIcons name="inbox" size={32} color={COLORS.primary} />
                </View>
                <Text style={styles.emptyTitle}>No ongoing orders</Text>
                <Text style={styles.emptySubtitle}>Check back soon for updates.</Text>
            </View>
        </View>
    );

    const renderActiveContent = () => (
        <View style={styles.content}>
            {/* Delivery Card 1 - On the Way */}
            <View style={styles.activeDeliveryCard}>
                {/* Card Header */}
                <View style={styles.activeCardHeader}>
                    <View>
                        <Text style={styles.activeOrderId}>Order #FP12345</Text>
                        <Text style={styles.activeEstDelivery}>Est. Delivery: 12:45 PM</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: 'rgba(135, 25, 198, 0.2)' }]}>
                        <Text style={[styles.statusText, { color: COLORS.primary }]}>On the Way</Text>
                    </View>
                </View>
                {/* Divider */}
                <View style={styles.divider} />
                {/* Pickup Section */}
                <View style={styles.activeSection}>
                    <View style={[styles.activeIconContainer, styles.primaryIconBg]}>
                        <MaterialIcons name="storefront" size={20} color={COLORS.primary} />
                    </View>
                    <View style={styles.activeDetails}>
                        <Text style={styles.activeTitle}>Pickup: Domino's Pizza</Text>
                        <Text style={styles.activeSubtitle}>123 Pizza Lane, Foodville</Text>
                    </View>
                    <TouchableOpacity style={styles.phoneButton}>
                        <MaterialIcons name="phone" size={24} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                </View>
                {/* Drop-off Section */}
                <View style={styles.activeSection}>
                    <View style={[styles.activeIconContainer, styles.primaryIconBg]}>
                        <MaterialIcons name="person" size={20} color={COLORS.primary} />
                    </View>
                    <View style={styles.activeDetails}>
                        <Text style={styles.activeTitle}>Drop-off: Jane Doe</Text>
                        <Text style={styles.activeSubtitle}>456 Main Street, Anytown</Text>
                    </View>
                    <TouchableOpacity style={styles.phoneButton}>
                        <MaterialIcons name="phone" size={24} color={COLORS.textSecondary} />
                    </TouchableOpacity>
                </View>
                {/* Order Details */}
                <View style={styles.orderDetailsContainer}>
                    <View style={[styles.orderDetailsIcon, styles.primaryIconBg]}>
                        <MaterialIcons name="receipt-long" size={24} color={COLORS.primary} />
                    </View>
                    <Text style={styles.orderDetailsText} numberOfLines={1}>2 items: Pepperoni Pizza, Diet Coke</Text>
                </View>
                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.navigateButton}>
                        <MaterialIcons name="near-me" size={20} color={COLORS.primary} />
                        <Text style={styles.buttonText}>Navigate</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.markDeliveredButton}>
                        <MaterialIcons name="task-alt" size={20} color={COLORS.white} />
                        <Text style={[styles.buttonText, { color: COLORS.white }]}>Mark Delivered</Text>
                    </TouchableOpacity>
                </View>
            </View>
            {/* Delivery Card 2 - Picked Up (also in Active) */}
            <View style={styles.activeDeliveryCard}>
                {/* Reuse the same as Ongoing for brevity */}
                {/* ... (same as Ongoing card) */}
            </View>
        </View>
    );

    const renderCompletedContent = () => (
        <View style={styles.content}>
            {/* Delivery Card 1 - Completed */}
            <View style={styles.completedCard}>
                <View style={styles.completedHeader}>
                    <View>
                        <Text style={styles.completedOrderId}>Order #G5H1K9</Text>
                        <Text style={styles.completedDate}>Oct 26, 2023, 7:15 PM</Text>
                    </View>
                    <View style={[styles.completedStatus, { backgroundColor: COLORS.primary }]}>
                        <Text style={styles.completedStatusText}>Delivered</Text>
                    </View>
                </View>
                <View style={styles.completedDivider} />
                {/* From & To */}
                <View style={styles.fromToContainer}>
                    {/* From */}
                    <View style={styles.fromToSection}>
                        <View style={[styles.completedIconContainer, styles.primaryIconBg]}>
                            <MaterialIcons name="storefront" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.completedInfo}>
                            <Text style={styles.completedName} numberOfLines={1}>The Pizza Place</Text>
                            <Text style={styles.completedAddress} numberOfLines={2}>123 Market St, Foodie City</Text>
                        </View>
                    </View>
                    {/* To */}
                    <View style={styles.fromToSection}>
                        <View style={[styles.completedIconContainer, styles.primaryIconBg]}>
                            <MaterialIcons name="person" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.completedInfo}>
                            <Text style={styles.completedName} numberOfLines={1}>Alex Johnson</Text>
                            <Text style={styles.completedAddress} numberOfLines={2}>456 Main Ave, Apt 7B</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.completedDivider} />
                {/* Summary & Earnings */}
                <View style={styles.completedSummary}>
                    <View>
                        <Text style={styles.summaryLabel}>Items</Text>
                        <Text style={styles.summaryItems}>Pizza, Soda + 1 more</Text>
                    </View>
                    <Text style={styles.earnings}>$5.75</Text>
                </View>
            </View>
            {/* Delivery Card 2 - Completed */}
            <View style={styles.completedCard}>
                <View style={styles.completedHeader}>
                    <View>
                        <Text style={styles.completedOrderId}>Order #F2B4N7</Text>
                        <Text style={styles.completedDate}>Oct 26, 2023, 5:42 PM</Text>
                    </View>
                    <View style={[styles.completedStatus, { backgroundColor: COLORS.primary }]}>
                        <Text style={styles.completedStatusText}>Delivered</Text>
                    </View>
                </View>
                <View style={styles.completedDivider} />
                {/* From & To */}
                <View style={styles.fromToContainer}>
                    {/* From */}
                    <View style={styles.fromToSection}>
                        <View style={[styles.completedIconContainer, styles.primaryIconBg]}>
                            <MaterialIcons name="storefront" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.completedInfo}>
                            <Text style={styles.completedName} numberOfLines={1}>Burger Bonanza</Text>
                            <Text style={styles.completedAddress} numberOfLines={2}>789 Burger Lane, Grillsville</Text>
                        </View>
                    </View>
                    {/* To */}
                    <View style={styles.fromToSection}>
                        <View style={[styles.completedIconContainer, styles.primaryIconBg]}>
                            <MaterialIcons name="person" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.completedInfo}>
                            <Text style={styles.completedName} numberOfLines={1}>Maria Garcia</Text>
                            <Text style={styles.completedAddress} numberOfLines={2}>101 Park View, Apt 3C</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.completedDivider} />
                {/* Summary & Earnings */}
                <View style={styles.completedSummary}>
                    <View>
                        <Text style={styles.summaryLabel}>Items</Text>
                        <Text style={styles.summaryItems}>Cheeseburger, Fries, Milkshake</Text>
                    </View>
                    <Text style={styles.earnings}>$4.90</Text>
                </View>
            </View>
        </View>
    );

    const renderContent = () => {
        switch (activeTab) {
            case "Upcoming":
                return renderUpcomingContent();
            case "Ongoing":
                return renderOngoingContent();
            case "Active":
                return renderActiveContent();
            case "Completed":
                return renderCompletedContent();
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Deliveries</Text>
            </View>
            {/* Tab Bar */}
            <View style={styles.tabBar}>
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[
                            styles.tabButton,
                            activeTab === tab && styles.activeTabButton,
                        ]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text
                            style={[
                                styles.tabButtonText,
                                activeTab === tab && styles.activeTabButtonText,
                            ]}
                        >
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
            {/* Content */}
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {renderContent()}
            </ScrollView>
        </SafeAreaView>
    );
};

export default DeliveriesScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.background,
        paddingHorizontal: 16,
        paddingVertical: 16,
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    tabBar: {
        flexDirection: "row",
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: "#e5e7eb",
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    tabButton: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 8,
    },
    activeTabButton: {
        borderBottomWidth: 2,
        borderBottomColor: COLORS.primary,
    },
    tabButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.textSecondary,
    },
    activeTabButtonText: {
        color: COLORS.primary,
        fontWeight: "700",
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 24,
    },
    content: {
        gap: 16,
    },
    // Upcoming Styles
    deliveryCard: {
        backgroundColor: COLORS.secondary,
        borderRadius: 12,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(135,25,198,0.1)",
    },
    orderId: {
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textSecondary,
    },
    pickupTime: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.primary,
    },
    section: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 16,
        minHeight: 72,
    },
    borderBottomLight: {
        borderBottomWidth: 1,
        borderBottomColor: "rgba(135,25,198,0.1)",
    },
    sectionLeft: {
        flexDirection: "row",
        alignItems: "flex-start",
        flex: 1,
        gap: 16,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryIconBg: {
        backgroundColor: `rgba(135,25,198,0.1)`,
    },
    vendorInfo: {
        flex: 1,
        justifyContent: "center",
    },
    vendorName: {
        fontSize: 16,
        fontWeight: "600",
        color: COLORS.textPrimary,
    },
    vendorAddress: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    vendorPhone: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    callButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryBgLight: {
        backgroundColor: `rgba(135,25,198,0.1)`,
    },
    orderSummary: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingTop: 12,
        marginTop: 4,
    },
    orderItems: {
        fontSize: 14,
        color: COLORS.textSecondary,
        flex: 1,
    },
    borderTopLight: {
        borderTopWidth: 1,
        borderTopColor: "rgba(135,25,198,0.1)",
    },
    emptyState: {
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        borderStyle: "dashed",
        padding: 32,
        marginTop: 16,
        gap: 16,
    },
    emptyIconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: "center",
        justifyContent: "center",
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: COLORS.textPrimary,
        textAlign: "center",
    },
    emptySubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: "center",
        maxWidth: 256,
    },
    // Active/Ongoing Styles
    activeDeliveryCard: {
        backgroundColor: COLORS.secondary,
        borderRadius: 12,
        padding: 16,
        gap: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    activeCardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    activeOrderId: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    activeEstDelivery: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 9999,
    },
    statusText: {
        fontSize: 12,
        fontWeight: "500",
    },
    divider: {
        borderTopWidth: 1,
        borderTopColor: "rgba(135,25,198,0.1)",
    },
    activeSection: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 16,
    },
    activeIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 4,
    },
    activeDetails: {
        flex: 1,
    },
    activeTitle: {
        fontSize: 16,
        fontWeight: "500",
        color: COLORS.textPrimary,
    },
    activeSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    phoneButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
    },
    orderDetailsContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.5)",
        padding: 12,
        borderRadius: 8,
        gap: 16,
    },
    orderDetailsIcon: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    orderDetailsText: {
        fontSize: 14,
        color: COLORS.textPrimary,
        flex: 1,
    },
    actionButtons: {
        flexDirection: "row",
        gap: 12,
    },
    navigateButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: `rgba(135,25,198,0.5)`,
    },
    markDeliveredButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        height: 48,
        borderRadius: 8,
        backgroundColor: COLORS.primary,
    },
    buttonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.primary,
    },
    // Completed Styles
    completedCard: {
        backgroundColor: COLORS.secondary,
        borderRadius: 12,
        padding: 16,
        gap: 16,
    },
    completedHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
    },
    completedOrderId: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    completedDate: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    completedStatus: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 9999,
    },
    completedStatusText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.white,
    },
    completedDivider: {
        borderTopWidth: 1,
        borderTopColor: "rgba(135,25,198,0.2)",
    },
    fromToContainer: {
        gap: 12,
    },
    fromToSection: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
    },
    completedIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 4,
    },
    completedInfo: {
        flex: 1,
        justifyContent: "center",
    },
    completedName: {
        fontSize: 16,
        fontWeight: "500",
        color: COLORS.textPrimary,
    },
    completedAddress: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    completedSummary: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 16,
    },
    summaryLabel: {
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textSecondary,
    },
    summaryItems: {
        fontSize: 16,
        fontWeight: "500",
        color: COLORS.textPrimary,
    },
    earnings: {
        fontSize: 24,
        fontWeight: "700",
        color: "#1E8449",
    },
});