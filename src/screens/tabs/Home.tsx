import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Switch,
  Dimensions,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { COLORS } from "../../themes/theme";

const { width: screenWidth } = Dimensions.get("window");

const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const [isOnline, setIsOnline] = useState(true);

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: COLORS.background },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDt2Ga0XPkIN70doeI-dJdY-oIUEpWIT82B6bwQpg-CT-3KQDNSmLdyOmqKzVw05YzV3mRAhyBd-Zc7aDxUV9Oj8fVWX__9he6mVu6CBcqFgB_aSSNQnsg3XLoImXfazn_VpwtK16jxZpimyXYyDfAJ7J1f6vGHJlpey__DHjr_zY-F5NwRa6QBg1o0KOqwWqGQ-qCUXnDWIxAKboowmaLJMR5n9guVgjEvholL2SwG0q64jSgjaK6gs6e_WnLGYTGLgCOyE_nhlLbr" }}
            style={styles.profileImage}
            resizeMode="cover"
          />
          <Text style={styles.greeting}>👋 Hi, Arjun!</Text>
        </View>
        <TouchableOpacity style={styles.notificationsButton}>
          <MaterialIcons name="notifications" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Online/Offline Toggle */}
      <View style={styles.toggleContainer}>
        <View style={styles.toggleCard}>
          <Text style={styles.toggleLabel}>You're Online</Text>
          <Switch
            value={isOnline}
            onValueChange={setIsOnline}
            trackColor={{ false: "#e5e7eb", true: COLORS.primary }}
            thumbColor={isOnline ? COLORS.white : COLORS.white}
            ios_backgroundColor="#e5e7eb"
          />
        </View>
      </View>

      {/* Main Scrollable Content */}
      <ScrollView
        style={styles.main}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Performance Overview - Scrollable */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.statsScroll}
          contentContainerStyle={styles.statsContainer}
        >
          {/* Earnings Card */}
          <View style={styles.statCard}>
            <MaterialIcons name="account-balance-wallet" size={24} color={COLORS.primary} />
            <View style={styles.statContent}>
              <Text style={styles.statValue}>₹ 1,250</Text>
              <Text style={styles.statLabel}>Today's Earnings</Text>
            </View>
          </View>
          {/* Completed Orders Card */}
          <View style={styles.statCard}>
            <MaterialIcons name="inventory-2" size={24} color={COLORS.primary} />
            <View style={styles.statContent}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Completed Orders</Text>
            </View>
          </View>
          {/* Distance Covered Card */}
          <View style={styles.statCard}>
            <MaterialIcons name="pin-drop" size={24} color={COLORS.primary} />
            <View style={styles.statContent}>
              <Text style={styles.statValue}>28 km</Text>
              <Text style={styles.statLabel}>Distance Covered</Text>
            </View>
          </View>
        </ScrollView>

        {/* New Order Card - Accept/Reject */}
        <View style={styles.newOrderCard}>
          <View style={styles.newOrderHeader}>
            <MaterialIcons name="shopping-bag" size={24} color={COLORS.primary} />
            <Text style={styles.newOrderTitle}>New Order Incoming!</Text>
          </View>
          {/* Google Map Image Placeholder */}
          <Image
            source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBi4x0wl_D6rqTaMAIYfTixaPa5T7UIlWKu0keuOPQ0FqgMJ5tLEmaqhHEIzqKBeRq9P3qykjcuBOPq5ISgD3iFwoQL92HKBe2IrqOgJI_1nuQMyMg1QrtlMluoXcBaYaGWfNOpZNgkJt_gPjHsvJmn_YscGRuLUZg6t7Jy3p653i2O4Vla0quzP47u-HZGRtVYsyDRChwrv2tC0DvUl5-61lPFjR7Fd4cxuqB3et7Uk-0CRE16_MgO8aobhkZCzMgvBRNwm34JggUv" }}
            style={styles.mapImage}
            resizeMode="cover"
          />
          <View style={styles.newOrderDetails}>
            <Text style={styles.newOrderSubtitle}>From: Pizza Corner</Text>
            <Text style={styles.newOrderAddress}>To: 456 Food Street, City Center</Text>
            <Text style={styles.newOrderETA}>Distance: 2.5 km | Est. Time: 10 min</Text>
            <Text style={styles.newOrderAmount}>₹ 45.00</Text>
          </View>
          <View style={styles.newOrderActions}>
            <TouchableOpacity style={[styles.actionButton, styles.rejectButton]}>
              <Text style={styles.rejectButtonText}>Reject</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.acceptButton]}>
              <Text style={styles.acceptButtonText}>Accept</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Active Delivery Module */}
        <View style={styles.activeDeliveryCard}>
          <Image
            source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBi4x0wl_D6rqTaMAIYfTixaPa5T7UIlWKu0keuOPQ0FqgMJ5tLEmaqhHEIzqKBeRq9P3qykjcuBOPq5ISgD3iFwoQL92HKBe2IrqOgJI_1nuQMyMg1QrtlMluoXcBaYaGWfNOpZNgkJt_gPjHsvJmn_YscGRuLUZg6t7Jy3p653i2O4Vla0quzP47u-HZGRtVYsyDRChwrv2tC0DvUl5-61lPFjR7Fd4cxuqB3et7Uk-0CRE16_MgO8aobhkZCzMgvBRNwm34JggUv" }}
            style={styles.activeImage}
            resizeMode="cover"
          />
          <View style={styles.activeContent}>
            <View>
              <Text style={styles.activeSubtitle}>Active Delivery</Text>
              <Text style={styles.activeTitle}>The Burger Place</Text>
            </View>
            <View style={styles.activeDetailRow}>
              <MaterialIcons name="person-pin-circle" size={20} color={COLORS.primary} />
              <View>
                <Text style={styles.activeName}>Priya Sharma</Text>
                <Text style={styles.activeAddress}>123, Sunshine Apartments, Mumbai</Text>
                <Text style={styles.activeETA}>3.2 km • 12 min</Text>
              </View>
            </View>
            <View style={styles.progressContainer}>
              <View style={styles.progressLabels}>
                <Text style={styles.progressLabel}>Picked Up</Text>
                <Text style={styles.progressLabel}>Delivering</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={styles.progressFill} />
              </View>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.navigateButton}>
                <MaterialIcons name="navigation" size={20} color={COLORS.white} />
                <Text style={styles.buttonText}>Navigate</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.callButton}>
                <MaterialIcons name="call" size={20} color={COLORS.primary} />
                <Text style={styles.buttonText}>Call</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Recent Deliveries */}
        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Deliveries</Text>
          <View style={styles.recentList}>
            {/* Recent Item 1 */}
            <View style={styles.recentItem}>
              <View style={styles.recentIcon}>
                <MaterialIcons name="receipt-long" size={24} color={COLORS.textPrimary} />
              </View>
              <View style={styles.recentDetails}>
                <Text style={styles.recentOrder}>Order #5821</Text>
                <Text style={styles.recentCustomer}>Rohit Verma</Text>
              </View>
              <View style={styles.recentRight}>
                <Text style={styles.recentAmount}>₹ 85</Text>
                <Text style={styles.recentTime}>15 min ago</Text>
              </View>
            </View>
            {/* Recent Item 2 */}
            <View style={styles.recentItem}>
              <View style={styles.recentIcon}>
                <MaterialIcons name="receipt-long" size={24} color={COLORS.textPrimary} />
              </View>
              <View style={styles.recentDetails}>
                <Text style={styles.recentOrder}>Order #5820</Text>
                <Text style={styles.recentCustomer}>Anjali Singh</Text>
              </View>
              <View style={styles.recentRight}>
                <Text style={styles.recentAmount}>₹ 110</Text>
                <Text style={styles.recentTime}>45 min ago</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: COLORS.background,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  greeting: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  notificationsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  toggleCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  toggleLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.textPrimary,
  },
  main: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 96,
  },
  statsScroll: {
    paddingHorizontal: 16,
  },
  statsContainer: {
    gap: 12,
    paddingVertical: 8,
  },
  statCard: {
    width: 120,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
    gap: 8,
  },
  statContent: {
    gap: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  newOrderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    margin: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
    gap: 12,
  },
  newOrderHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  newOrderTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textPrimary,
    flex: 1,
  },
  mapImage: {
    width: "100%",
    height: 120,
    borderRadius: 8,
  },
  newOrderDetails: {
    gap: 4,
  },
  newOrderSubtitle: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: "500",
  },
  newOrderAddress: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  newOrderETA: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  newOrderAmount: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
  },
  newOrderActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  rejectButton: {
    backgroundColor: "#f3f4f6",
    borderWidth: 1,
    borderColor: "#d1d5db",
  },
  acceptButton: {
    backgroundColor: COLORS.primary,
  },
  rejectButtonText: {
    color: COLORS.textSecondary,
    fontWeight: "600",
  },
  acceptButtonText: {
    color: COLORS.white,
    fontWeight: "600",
  },
  activeDeliveryCard: {
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    backgroundColor: COLORS.white,
  },
  activeImage: {
    width: "100%",
    height: 120,
  },
  activeContent: {
    padding: 16,
    gap: 16,
  },
  activeSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  activeTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  activeDetailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  activeName: {
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.textPrimary,
  },
  activeAddress: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  activeETA: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
    marginTop: 4,
  },
  progressContainer: {
    gap: 8,
  },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.textSecondary,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#e5e7eb",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    width: "60%",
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
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
  },
  callButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: `${COLORS.primary}33`,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  recentSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  recentList: {
    gap: 12,
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  recentIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: `${COLORS.primary}1A`,
    alignItems: "center",
    justifyContent: "center",
  },
  recentDetails: {
    flex: 1,
  },
  recentOrder: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  recentCustomer: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  recentRight: {
    alignItems: "flex-end",
  },
  recentAmount: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  recentTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});