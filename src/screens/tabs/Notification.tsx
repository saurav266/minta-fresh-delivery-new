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

const NotificationsScreen = () => {
  const insets = useSafeAreaInsets();
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "Orders", "Earnings", "Alerts"];

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: COLORS.background },
      ]}
    >
      {/* Header with Title and Filters */}
      <View style={styles.headerContainer}>
        {/* Title Row */}
        <View style={styles.titleRow}>
          <Text style={styles.headerTitle}>Notifications</Text>
          <TouchableOpacity style={styles.markAllButton}>
            <MaterialIcons name="done-all" size={20} color={COLORS.primary} />
            <Text style={styles.markAllText}>Mark all as read</Text>
          </TouchableOpacity>
        </View>

        {/* Filter Bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.activeFilterButton,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter && styles.activeFilterText,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Main Content */}
      <ScrollView
        style={styles.main}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Unseen Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>New</Text>
          {/* Unseen Notification Card 1 */}
          <View style={styles.unseenCard}>
            <View style={[styles.iconContainer, styles.primaryIconBg]}>
              <MaterialIcons name="shopping-bag" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>New order assigned!</Text>
              <Text style={styles.cardTime}>2 min ago</Text>
            </View>
            <View style={styles.unreadDot} />
          </View>
          {/* Unseen Notification Card 2 */}
          <View style={styles.unseenCard}>
            <View style={[styles.iconContainer, styles.primaryIconBg]}>
              <MaterialIcons name="notifications-active" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Reminder: Peak hours start at 5 PM</Text>
              <Text style={styles.cardTime}>3h ago</Text>
            </View>
            <View style={styles.unreadDot} />
          </View>
        </View>

        {/* Seen Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Earlier</Text>
          {/* Seen Notification Card 1 */}
          <View style={styles.seenCard}>
            <View style={[styles.iconContainer, styles.grayIconBg]}>
              <MaterialIcons name="account-balance-wallet" size={24} color={COLORS.muted} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitleSeen}>Your weekly earnings are available</Text>
              <Text style={styles.cardTime}>1 day ago</Text>
            </View>
          </View>
          {/* Seen Notification Card 2 */}
          <View style={styles.seenCard}>
            <View style={[styles.iconContainer, styles.grayIconBg]}>
              <MaterialIcons name="support-agent" size={24} color={COLORS.muted} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitleSeen}>Support message received</Text>
              <Text style={styles.cardTime}>2 days ago</Text>
            </View>
          </View>
          {/* Seen Notification Card 3 */}
          <View style={styles.seenCard}>
            <View style={[styles.iconContainer, styles.grayIconBg]}>
              <MaterialIcons name="star" size={24} color={COLORS.muted} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitleSeen}>You've received a 5-star rating!</Text>
              <Text style={styles.cardTime}>3 days ago</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  headerContainer: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  markAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  markAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  filterScroll: {
    backgroundColor: COLORS.white,
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    alignItems: "center",
  },
  filterButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 9999,
    backgroundColor: "#f3f4f6",
  },
  activeFilterButton: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.textSecondary,
  },
  activeFilterText: {
    color: COLORS.white,
    fontWeight: "600",
  },
  main: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  section: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.05,
    marginBottom: 12,
  },
  unseenCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    backgroundColor: `rgba(135,25,198,0.05)`,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: `rgba(135,25,198,0.2)`,
  },
  seenCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    backgroundColor: "#f9fafb",
    padding: 16,
    borderRadius: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  primaryIconBg: {
    backgroundColor: `rgba(135,25,198,0.1)`,
  },
  grayIconBg: {
    backgroundColor: "#f3f4f6",
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  cardTitleSeen: {
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.textPrimary,
  },
  cardTime: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginTop: 4,
  },
});