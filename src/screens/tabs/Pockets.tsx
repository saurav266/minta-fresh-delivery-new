import React from "react";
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

const EarningsScreen = () => {
    const insets = useSafeAreaInsets();

    const [selectedFilter, setSelectedFilter] = React.useState("This Week");
    const [activeTab, setActiveTab] = React.useState("Deliveries");

    const filters = ["Today", "This Week", "This Month", "Custom"];

    const chartData = [
        { height: "80%", label: "Mon", isActive: false },
        { height: "50%", label: "Tue", isActive: false },
        { height: "30%", label: "Wed", isActive: false },
        { height: "100%", label: "Thu", isActive: true },
        { height: "40%", label: "Fri", isActive: false },
        { height: "90%", label: "Sat", isActive: false },
        { height: "80%", label: "Sun", isActive: false },
    ];

    const transactions = [
        { id: "12345678", time: "Today, 4:15 PM", amount: 12.50 },
        { id: "12345677", time: "Today, 2:30 PM", amount: 9.75 },
        { id: "12345676", time: "Today, 11:10 AM", amount: 15.20 },
        { id: "12345675", time: "Yesterday, 8:45 PM", amount: 11.00 },
    ];

    return (
        <SafeAreaView
            style={[
                styles.safeArea,
                { backgroundColor: COLORS.background },
            ]}
        >
            {/* Top App Bar */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Earnings</Text>
                <View style={styles.rightPlaceholder} />
            </View>

            {/* Main Content */}
            <ScrollView
                style={styles.main}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Summary Card */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Total Earnings (This Week)</Text>
                    <Text style={styles.summaryAmount}>$452.50</Text>
                    <Text style={styles.summaryUpdated}>Updated just now</Text>
                </View>

                {/* Segmented Buttons / Date Filter */}
                <View style={styles.segmentedContainer}>
                    <View style={styles.segmented}>
                        {filters.map((filter) => (
                            <TouchableOpacity
                                key={filter}
                                style={[
                                    styles.segmentButton,
                                    selectedFilter === filter && styles.segmentButtonActive,
                                ]}
                                onPress={() => setSelectedFilter(filter)}
                            >
                                <Text
                                    style={[
                                        styles.segmentButtonText,
                                        selectedFilter === filter && styles.segmentButtonTextActive,
                                    ]}
                                >
                                    {filter}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Earnings Chart */}
                <View style={styles.chartContainer}>
                    <View style={styles.chartHeader}>
                        <View>
                            <Text style={styles.chartTitle}>Weekly Breakdown</Text>
                            <View style={styles.chartSubHeader}>
                                <Text style={styles.chartPeriod}>This Week</Text>
                                <Text style={styles.chartGrowth}>+15.2%</Text>
                            </View>
                        </View>
                        <Text style={styles.chartAmount}>$452.50</Text>
                    </View>
                    <View style={styles.chart}>
                        {chartData.map((item, index) => (
                            <View key={index} style={styles.chartBarContainer}>
                                <View
                                    style={[
                                        styles.chartBar,
                                        { height: item.height },
                                        item.isActive ? styles.chartBarActive : styles.chartBarInactive,
                                    ]}
                                />
                                <Text
                                    style={[
                                        styles.chartLabel,
                                        item.isActive && styles.chartLabelActive,
                                    ]}
                                >
                                    {item.label}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <View style={styles.tabs}>
                        {["Deliveries", "Bonuses", "Adjustments"].map((tab) => (
                            <TouchableOpacity
                                key={tab}
                                style={[
                                    styles.tab,
                                    activeTab === tab && styles.tabActive,
                                ]}
                                onPress={() => setActiveTab(tab)}
                            >
                                <Text
                                    style={[
                                        styles.tabText,
                                        activeTab === tab ? styles.tabTextActive : styles.tabTextInactive,
                                    ]}
                                >
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Transaction List */}
                <View style={styles.transactionsContainer}>
                    {transactions.map((transaction) => (
                        <View key={transaction.id} style={styles.transactionItem}>
                            <View style={styles.transactionIcon}>
                                <MaterialIcons name="receipt-long" size={24} color={COLORS.primary} />
                            </View>
                            <View style={styles.transactionDetails}>
                                <Text style={styles.transactionTitle}>Order #{transaction.id}</Text>
                                <Text style={styles.transactionTime}>{transaction.time}</Text>
                            </View>
                            <Text style={styles.transactionAmount}>+ ${transaction.amount.toFixed(2)}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>

            {/* Floating Action Button */}
            <TouchableOpacity style={[styles.fab, { bottom: insets.bottom + 24 }]}>
                <MaterialIcons name="account-balance" size={28} color={COLORS.white} />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default EarningsScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        paddingHorizontal: 16,
        paddingVertical: 16,
        paddingBottom: 12,
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    backButton: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        flex: 1,
        textAlign: "center",
        fontSize: 20,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    rightPlaceholder: {
        width: 40,
        height: 40,
    },
    main: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        paddingBottom: 24,
    },
    summaryCard: {
        backgroundColor: COLORS.white,
        padding: 24,
        margin: 16,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
    },
    summaryLabel: {
        fontSize: 16,
        fontWeight: "600",
        color: COLORS.textSecondary,
    },
    summaryAmount: {
        fontSize: 48,
        fontWeight: "800",
        color: COLORS.textPrimary,
        marginTop: 4,
        letterSpacing: -1,
    },
    summaryUpdated: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 8,
    },
    segmentedContainer: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    segmented: {
        flexDirection: "row",
        height: 44,
        backgroundColor: COLORS.background,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        padding: 4,
    },
    segmentButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 8,
    },
    segmentButtonActive: {
        backgroundColor: COLORS.primary,
    },
    segmentButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textSecondary,
    },
    segmentButtonTextActive: {
        color: COLORS.white,
    },
    chartContainer: {
        backgroundColor: COLORS.white,
        margin: 16,
        padding: 16,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
        gap: 16,
    },
    chartHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    chartTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    chartSubHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 4,
    },
    chartPeriod: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    chartGrowth: {
        fontSize: 14,
        fontWeight: "700",
        color: "#078847",
    },
    chartAmount: {
        fontSize: 24,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    chart: {
        flexDirection: "row",
        height: 160,
        alignItems: "flex-end",
        justifyContent: "space-around",
        gap: 16,
    },
    chartBarContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "flex-end",
    },
    chartBar: {
        width: "100%",
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    chartBarActive: {
        backgroundColor: COLORS.primary,
    },
    chartBarInactive: {
        backgroundColor: `rgba(135, 25, 198, 0.2)`,
    },
    chartLabel: {
        fontSize: 12,
        fontWeight: "700",
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    chartLabelActive: {
        color: COLORS.primary,
        fontWeight: "800",
    },
    tabsContainer: {
        backgroundColor: COLORS.white,
        marginTop: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#e5e7eb",
    },
    tabs: {
        flexDirection: "row",
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    tab: {
        flex: 1,
        alignItems: "center",
        paddingBottom: 13,
    },
    tabActive: {
        borderBottomWidth: 3,
        borderBottomColor: COLORS.primary,
    },
    tabText: {
        fontSize: 14,
        fontWeight: "700",
        letterSpacing: 0.015,
    },
    tabTextActive: {
        color: COLORS.primary,
    },
    tabTextInactive: {
        color: COLORS.textSecondary,
    },
    transactionsContainer: {
        gap: 12,
        padding: 16,
    },
    transactionItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
        gap: 16,
    },
    transactionIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: `rgba(135, 25, 198, 0.1)`,
        alignItems: "center",
        justifyContent: "center",
    },
    transactionDetails: {
        flex: 1,
    },
    transactionTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    transactionTime: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    transactionAmount: {
        fontSize: 18,
        fontWeight: "700",
        color: "#078847",
    },
    fab: {
        position: "absolute",
        right: 16,
        height: 64,
        width: 64,
        borderRadius: 32,
        backgroundColor: COLORS.primary,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 8,
    },
});