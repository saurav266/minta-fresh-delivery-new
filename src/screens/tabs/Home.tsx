import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  Switch,
  Dimensions,
  RefreshControl, // Imported to help center offline content
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../../themes/theme';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';

const { height } = Dimensions.get('window');

const DeliveryPartnerApp = () => {
  // Simple local state, not syncing with backend
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'New', 'Ongoing', 'Completed'];

  const orders = [
    {
      id: '67890',
      title: 'Delivery to Jane Doe',
      status: 'ACTIVE',
      statusColor: '#10B981',
      statusBg: '#D1FAE5',
      pickup: 'Butcher Shop A',
      dropoff: '456 Oak Avenue',
      earnings: '$8.50',
      hasMap: false,
      actions: ['navigate', 'call'],
    },
    {
      id: '12345',
      title: "Meat Lovers' Feast",
      status: 'NEW',
      statusColor: '#D97706',
      statusBg: '#FEF3C7',
      pickup: 'The Grand Butchery',
      dropoff: '123 Maple St.',
      earnings: '$12.00',
      hasMap: true,
      timer: '00:45',
      actions: ['reject', 'accept'],
    },
    {
      id: '54321',
      title: 'Family BBQ Pack',
      status: 'ACCEPTED',
      statusColor: '#3B82F6',
      statusBg: '#DBEAFE',
      pickup: 'Savory Meats Co.',
      dropoff: '789 Pine Lane',
      earnings: '$9.75',
      hasMap: false,
      actions: ['start'],
    },
    {
      id: '11223',
      title: 'Chicken Wings Special',
      status: 'MISSED',
      statusColor: '#EF4444',
      statusBg: '#FEE2E2',
      pickup: 'The Chicken Coop',
      time: '08:30 PM',
      hasMap: false,
      actions: [],
      opacity: 0.6,
    },
  ];

  const user = useAuth();

  const {data: deliveryPartner, refetch, isLoading} = useDeliveryPartner(user.deliveryId!);

  const handleRefresh = () => {
    refetch();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.profileImage}>
            <Image
              source={{ uri: deliveryPartner?.data.image?.url }}
              style={styles.profileImageInner}
            />
          </View>
          <View>
            <Text style={styles.welcomeText}>Welcome Back,</Text>
            <Text style={styles.userName}>{deliveryPartner?.data.name}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Icon name="notifications" size={24} color={COLORS.textSecondary} />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={handleRefresh}
          />
        }
      >
        {/* Online/Offline Toggle Card */}
        <View style={[styles.statusCard, !isOnline && styles.statusCardOffline]}>
          <View style={styles.statusLeft}>
            <View
              style={[
                styles.statusIcon,
                !isOnline && { backgroundColor: '#9CA3AF' }, // Grey when offline
              ]}
            >
              <Icon
                name={isOnline ? 'power-settings-new' : 'power-off'}
                size={28}
                color={COLORS.white}
              />
            </View>
            <View>
              <Text style={styles.statusTitle}>
                {isOnline ? "You're Online" : "You're Offline"}
              </Text>
              <Text style={styles.statusSubtitle}>
                {isOnline ? 'Available for new orders' : 'Go online to start earning'}
              </Text>
            </View>
          </View>
          <Switch
            value={isOnline}
            onValueChange={setIsOnline}
            trackColor={{ false: '#D1D5DB', true: COLORS.primary }}
            thumbColor={COLORS.white}
            ios_backgroundColor="#D1D5DB"
          />
        </View>

        {/* CONDITIONAL RENDERING:
            If isOnline is true, show Stats, Tabs, and Orders.
            If isOnline is false, show nothing (or an offline placeholder).
        */}
        {isOnline ? (
          <>
            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: '#F3E8FB' }]}>
                  <Icon
                    name="account-balance-wallet"
                    size={24}
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.statLabel}>Today's Earning</Text>
                <Text style={[styles.statValue, { color: COLORS.primary }]}>
                  $125.50
                </Text>
              </View>
              <View style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: '#FFEDD5' }]}>
                  <Icon name="pending-actions" size={24} color="#F97316" />
                </View>
                <Text style={styles.statLabel}>Pending</Text>
                <Text style={styles.statValue}>3</Text>
              </View>
              <View style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: '#D1FAE5' }]}>
                  <Icon name="task-alt" size={24} color="#10B981" />
                </View>
                <Text style={styles.statLabel}>Completed</Text>
                <Text style={styles.statValue}>12</Text>
              </View>
            </View>

            {/* Tabs */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.tabsContainer}
              contentContainerStyle={styles.tabsContent}
            >
              {tabs.map((tab) => (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.tab,
                    activeTab === tab && styles.activeTab,
                  ]}
                  onPress={() => setActiveTab(tab)}
                >
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === tab && styles.activeTabText,
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Orders List */}
            <View style={styles.ordersContainer}>
              {orders.map((order) => (
                <View
                  key={order.id}
                  style={[
                    styles.orderCard,
                    order.opacity && { opacity: order.opacity },
                  ]}
                >
                  {order.hasMap && (
                    <Image
                      source={{
                        uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs_v4Vlt80uzv3exiiA7-eAKnWpFtTad17vYsm-Sm-pyfoOpYITzNnsC8U4dnXEfQgoFz_zVWDB5TQzGDWluWlqqmnIJW8uz9QoAauXh0ytBD91fFBZvGjuWCxVPOwqxSG6Z9X_dnog2DFtrWTdhViIb3WZfBcyliNEGEHGglUKVBvcNACWC7LbC-mf3GZV6v_3z-SrIMsOn88HBUDueSKLP6vLCC79W6ZGlJtuUiJUxhzI7lU4Wi0DmKq7rsfgMaHLwRPaLmbow',
                      }}
                      style={styles.mapImage}
                      resizeMode="cover"
                    />
                  )}

                  <View style={styles.orderContent}>
                    <View style={styles.orderHeader}>
                      <View>
                        <Text style={styles.orderTitle}>{order.title}</Text>
                        <Text style={styles.orderId}>#{order.id}</Text>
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

                    {order.timer && (
                      <View style={styles.timerContainer}>
                        <Text style={styles.timerLabel}>Accept within:</Text>
                        <Text style={styles.timerValue}>{order.timer}</Text>
                      </View>
                    )}

                    <View style={styles.orderDetails}>
                      <View style={styles.orderDetailRow}>
                        <Icon
                          name="storefront"
                          size={20}
                          color={COLORS.muted}
                        />
                        <Text style={styles.orderDetailText}>
                          <Text style={styles.orderDetailLabel}>Pickup:</Text>{' '}
                          {order.pickup}
                        </Text>
                      </View>
                      {order.dropoff && (
                        <View style={styles.orderDetailRow}>
                          <Icon name="place" size={20} color={COLORS.muted} />
                          <Text style={styles.orderDetailText}>
                            <Text style={styles.orderDetailLabel}>Dropoff:</Text>{' '}
                            {order.dropoff}
                          </Text>
                        </View>
                      )}
                      {order.earnings && (
                        <View style={styles.orderDetailRow}>
                          <Icon
                            name="payments"
                            size={20}
                            color={COLORS.muted}
                          />
                          <Text style={styles.orderDetailText}>
                            <Text style={styles.orderDetailLabel}>Earnings:</Text>{' '}
                            {order.earnings}
                          </Text>
                        </View>
                      )}
                      {order.time && (
                        <View style={styles.orderDetailRow}>
                          <Icon
                            name="schedule"
                            size={20}
                            color={COLORS.muted}
                          />
                          <Text style={styles.orderDetailText}>
                            Time: {order.time}
                          </Text>
                        </View>
                      )}
                    </View>

                    {order.actions.length > 0 && (
                      <View style={styles.actionsContainer}>
                        {order.actions.includes('navigate') && (
                          <>
                            <TouchableOpacity style={styles.primaryButton}>
                              <Icon
                                name="navigation"
                                size={20}
                                color={COLORS.white}
                              />
                              <Text style={styles.primaryButtonText}>
                                Navigate
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.callButton}>
                              <Icon
                                name="call"
                                size={20}
                                color={COLORS.primary}
                              />
                            </TouchableOpacity>
                          </>
                        )}
                        {order.actions.includes('reject') && (
                          <>
                            <TouchableOpacity style={styles.secondaryButton}>
                              <Text style={styles.secondaryButtonText}>
                                Reject
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.primaryButton}>
                              <Text style={styles.primaryButtonText}>
                                Accept
                              </Text>
                            </TouchableOpacity>
                          </>
                        )}
                        {order.actions.includes('start') && (
                          <TouchableOpacity style={styles.primaryButtonFull}>
                            <Text style={styles.primaryButtonText}>
                              Start Delivery
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </>
        ) : (
          /* Offline Placeholder */
          <View style={styles.offlineContainer}>
            <Icon name="location-off" size={80} color="#D1D5DB" />
            <Text style={styles.offlineText}>You are currently offline</Text>
            <Text style={styles.offlineSubText}>
              Turn on your availability to see new orders and earnings.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={24} color={COLORS.primary} />
          <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="account-balance-wallet" size={24} color={COLORS.muted} />
          <Text style={styles.navText}>Earnings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="history" size={24} color={COLORS.muted} />
          <Text style={styles.navText}>History</Text>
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
    paddingBottom: 12,
    backgroundColor: COLORS.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'rgba(146, 53, 208, 0.2)',
    overflow: 'hidden',
  },
  profileImageInner: {
    width: '100%',
    height: '100%',
  },
  welcomeText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 112,
    gap: 20,
    minHeight: height * 0.7, // Ensures offline content can be centered nicely
  },
  statusCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F3E8FB',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  statusCardOffline: {
    backgroundColor: '#F3F4F6', // Lighter grey when offline
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  statusIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  statusSubtitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  offlineContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  offlineText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  offlineSubText: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    maxWidth: '70%',
    lineHeight: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  tabsContainer: {
    marginTop: 8,
    marginHorizontal: -16,
  },
  tabsContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 9999,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
    shadowOpacity: 0.15,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  activeTabText: {
    color: COLORS.white,
  },
  ordersContainer: {
    gap: 16,
    marginTop: 4,
  },
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  mapImage: {
    width: '100%',
    aspectRatio: 16 / 7,
  },
  orderContent: {
    padding: 16,
    gap: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  orderId: {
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
  timerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
    paddingVertical: 10,
  },
  timerLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  timerValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#EF4444',
  },
  orderDetails: {
    gap: 8,
    borderTopWidth: 1,
    borderColor: '#F3F4F6',
    paddingTop: 12,
  },
  orderDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orderDetailText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
    flex: 1,
  },
  orderDetailLabel: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 9999,
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 8,
  },
  primaryButtonFull: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 9999,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
  },
  secondaryButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E5E7EB',
    borderRadius: 9999,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3E8FB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 12,
    paddingBottom: 12,
    paddingHorizontal: 16,
  },
  navItem: {
    alignItems: 'center',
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

export default DeliveryPartnerApp;