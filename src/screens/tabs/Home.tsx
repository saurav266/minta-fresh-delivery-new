import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import {
  FlatList as GestureHandlerFlatList,
  GestureHandlerRootView
} from 'react-native-gesture-handler';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { 
  useDeliveryBroadcastedOrders, 
  useAcceptOrder, 
  useRejectOrder, 
  useDeliveryTodayStats,
  useClaimDeliveryReward
} from '../../api/hooks/useOrder';
import OnlineToggle from '../../components/online/OnlineToggle';
import { OrderCard } from '../../components/order/OrderCard';
import WarningBannerSlider from '../../components/warning/WarningBanner';
import { useWarningData } from '../../components/warning/useWarningData';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';
import { COLORS } from '../../themes/theme';
import { BroadcastStatus } from '../../types/order.types';
import {startOfDay, endOfDay} from "date-fns"
import NewOrderModal from '../../components/order/NewOrderModal';
import { wsService } from '../../socket/websocket.service';
import { EVENT_TYPES } from '../../constants/event.constant';
import { queryClient } from '../../api/queryClient';
import { handleNewDeliveryOrder, handleOrderReady } from '../../socket/handlers/order.handler';
const { width } = Dimensions.get('window');

// --- CONFIGURATION ---
const MAP_REGION = {
  latitude: 23.3441,
  longitude: 85.3096,
  latitudeDelta: 0.012,
  longitudeDelta: 0.012,
};

const DAILY_REWARDS = [
  {
    id: 'l1',
    level: 1,
    title: 'Daily Level 1',
    sub: 'Complete 10 orders today',
    target: 10,
    reward: 100,
    color: COLORS.primary,
    icon: 'seal-variant',
  },
  {
    id: 'l2',
    level: 2,
    title: 'Daily Level 2',
    sub: 'Complete 20 orders today',
    target: 20,
    reward: 300,
    color: '#34D399',
    icon: 'seal',
  },
];

const App = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  // --- REFS ---
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['20%', '70%'], []);
  const topListRef = useRef<GestureHandlerFlatList>(null);

  // --- STATE ---
  const [_, setTopIndex] = useState(0);

  const { deliveryId } = useAuth();
  const { data: deliveryPartner } = useDeliveryPartner(deliveryId ?? '');
  const warnings = useWarningData();
  const searchAnim = useRef(new Animated.Value(0)).current;

  // --- MODAL STATE ---
  const [modalVisible, setModalVisible] = useState(false);
  const acceptOrderMutation = useAcceptOrder();
  const rejectOrderMutation = useRejectOrder();

  // --- REAL-TIME NEW ORDER LISTENER ---
  useEffect(() => {
    const handleNewOrder = (msg: any) => {
      console.log('📦 [Delivery Home] Incoming Order Alert:', msg);
      const hasNewOrder = handleNewDeliveryOrder(msg);
      if (hasNewOrder) {
        setModalVisible(true);
      }
    };

    const handleReadyOrder = (msg: any) => {
      console.log('📦 [Delivery Home] Order Ready for Pickup Alert:', msg);
      handleOrderReady(msg);
    };

    wsService.on(EVENT_TYPES.NEW_DELIVERY_ORDER, handleNewOrder);
    wsService.on(EVENT_TYPES.ORDER_READY_FOR_PICKUP, handleReadyOrder);

    return () => {
      wsService.off(EVENT_TYPES.NEW_DELIVERY_ORDER, handleNewOrder);
      wsService.off(EVENT_TYPES.ORDER_READY_FOR_PICKUP, handleReadyOrder);
    };
  }, [setModalVisible]);

  // --- RADAR ANIMATION ---
  useEffect(() => {
    if (deliveryPartner?.data.isOnline) {
      Animated.loop(
        Animated.timing(searchAnim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        })
      ).start();
    } else {
      searchAnim.setValue(0);
    }
  }, [deliveryPartner?.data.isOnline]);
  const dynamicTopSlides = useMemo(() => {
    return warnings.map(w => ({
      id: w.id,
      bgColor: w.color,
      type: 'warning',
      title: w.title,
      sub: w.sub,
      btnText: w.btn,
      icon: w.icon,
      originalAction: w.action,
    }));
  }, [warnings]);

  // --- SLIDER LOGIC ---
  useEffect(() => {
    if (dynamicTopSlides.length === 0) return;
    const interval = setInterval(() => {
      setTopIndex(prevIndex => {
        const nextIndex =
          prevIndex >= dynamicTopSlides.length - 1 ? 0 : prevIndex + 1;
        if (topListRef.current) {
          topListRef.current.scrollToIndex({
            index: nextIndex,
            animated: true,
          });
        }
        return nextIndex;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, [dynamicTopSlides.length]);

  const { data: todayStats } = useDeliveryTodayStats();
  const completedCount = todayStats?.totalOrdersCompletedToday ?? 0;
  const claimRewardMutation = useClaimDeliveryReward();
  const totalTarget = 20;

  // Fetch Broadcasted Orders
  const { data: broadcastData } = useDeliveryBroadcastedOrders({
    limit: 10,
    startDate: startOfDay(new Date()).toISOString(),
    endDate: endOfDay(new Date()).toISOString(),
  });
  const broadcastedOrders = broadcastData?.pages[0]?.data.broadcasts || [];
  const newBroadcastedOrders = broadcastedOrders.filter(b => b.status === BroadcastStatus.PENDING);

  const getBroadcastStatusColor = (status: BroadcastStatus) => {
    switch (status) {
      case BroadcastStatus.PENDING: return COLORS.primary;
      case BroadcastStatus.ACCEPTED: return '#10B981';
      case BroadcastStatus.REJECTED: return '#EF4444';
      case BroadcastStatus.MISSED: return '#6B7280';
    }
  };

  // --- RENDERERS ---

  const renderTopItem = useCallback(({ item }: { item: any }) => {
    const handlePress = () => {
      if (item.type === 'warning' && item.originalAction) {
        if (item.originalAction.type === 'navigate') {
          navigation.navigate(item.originalAction.screen, item.originalAction.params);
        }
      }
    };

    return (
      <TouchableOpacity
        style={[styles.actionCardRow, { backgroundColor: item.bgColor }]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <View style={styles.actionIconCircle}>
          <MaterialCommunityIcons name={item.icon || 'alert'} size={24} color="#000" />
        </View>
        <View style={{ flex: 1, marginLeft: 15 }}>
          <Text style={styles.actionCardTitle}>{item.title}</Text>
          <Text style={styles.actionCardSub}>{item.sub}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#000" />
      </TouchableOpacity>
    );
  }, []);

  const renderBroadcastItem = useCallback(({ item }: { item: any }) => (
    <View key={item.id} style={{ width: 320, marginRight: 15 }}>
      <OrderCard 
        item={item} 
        onPress={() => navigation.navigate('OrderDetails', { orderId: item.orderId })} 
      />
    </View>
  ), [navigation]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>

        {/* MAP COMPONENT */}
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={MAP_REGION}
          customMapStyle={mapStyle}
        >
          <Marker coordinate={MAP_REGION}>
            <View style={styles.mapMarker}>
              <View style={styles.mapMarkerInner}>
                <MaterialCommunityIcons name="moped" size={14} color="#fff" />
              </View>
            </View>
          </Marker>
        </MapView>

        {/* LARGE RADAR OVERLAY */}
        {deliveryPartner?.data.isOnline && (
          <View style={styles.radarOverlay} pointerEvents="none">
            {[0, 1, 2].map((i) => (
              <Animated.View
                key={i}
                style={[
                  styles.bigRadarCircle,
                  {
                    transform: [{
                      scale: searchAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.2, 2.5 + i * 0.5],
                      })
                    }],
                    opacity: searchAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.4, 0],
                    }),
                  }
                ]}
              />
            ))}
          </View>
        )}

        {/* TOP COMMAND PANEL */}
        <View style={[styles.controlPanel, { top: insets.top + 10 }]}>
          <View style={styles.profileRow}>
            <View style={styles.profileInfo}>
              <Image
                source={{ uri: deliveryPartner?.data.image?.url }}
                style={styles.profileAvatar}
              />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.greeting}>Good Morning,</Text>
                <Text style={styles.profileName}>{deliveryPartner?.data.name || 'Partner'}</Text>
              </View>
            </View>
            <OnlineToggle
              isOnline={!!deliveryPartner?.data.isOnline}
              deliveryPartnerId={deliveryId!}
            />
          </View>
        </View>

        {/* WARNING SYSTEM (Subtle floating) */}
        {!deliveryPartner?.data.isOnline && (
          <View style={[styles.warningSection, { top: insets.top + 95 }]}>
            <WarningBannerSlider />
          </View>
        )}

        {/* BOTTOM DASHBOARD */}
        <BottomSheet
          ref={bottomSheetRef}
          index={1}
          snapPoints={snapPoints}
          handleIndicatorStyle={styles.bottomSheetIndicator}
          backgroundStyle={styles.bottomSheetContainer}
          containerStyle={{ zIndex: 999 }}
        >
          <BottomSheetScrollView
            contentContainerStyle={styles.dashboardScroll}
            showsVerticalScrollIndicator={false}
          >
            {/* Performance Snapshot */}
            <View style={styles.snapshotGrid}>
              <View style={[styles.snapshotCard, { backgroundColor: COLORS.secondary }]}>
                <MaterialCommunityIcons name="currency-inr" size={24} color={COLORS.primary} />
                <Text style={styles.snapshotValue}>₹{(todayStats?.totalEarningsToday ?? 0).toFixed(2)}</Text>
                <Text style={styles.snapshotLabel}>Today's Pay</Text>
              </View>
              <View style={[styles.snapshotCard, { backgroundColor: '#E0F2F1' }]}>
                <MaterialCommunityIcons name="check-decagram-outline" size={24} color="#00897B" />
                <Text style={styles.snapshotValue}>{completedCount}</Text>
                <Text style={styles.snapshotLabel}>Completed</Text>
              </View>
            </View>

            {/* Dynamic Tasks / Warnings Slider */}
            {dynamicTopSlides.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionHeader}>Important Tasks</Text>
                <GestureHandlerFlatList
                  ref={topListRef}
                  data={dynamicTopSlides}
                  renderItem={renderTopItem}
                  keyExtractor={item => item.id}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  snapToInterval={width - 40}
                  decelerationRate="fast"
                  contentContainerStyle={{ paddingLeft: 20 }}
                />
              </View>
            )}

            {/* Main Navigation Widgets */}
            <View style={styles.widgetGrid}>
              <TouchableOpacity
                style={styles.widget}
                onPress={() => navigation.navigate('Gigs')}
              >
                <View style={styles.widgetHeader}>
                  <Text style={styles.widgetTitle}>Book Gigs</Text>
                  <Ionicons name="calendar" size={20} color={COLORS.primary} />
                </View>
                <Text style={styles.widgetSub}>Plan your next delivery slots</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.widget}
                onPress={() => navigation.navigate('Gigs')} // Link as per original logic
              >
                <View style={styles.widgetHeader}>
                  <Text style={styles.widgetTitle}>Gig Details</Text>
                  <Ionicons name="information-circle" size={20} color={COLORS.primary} />
                </View>
                <Text style={styles.widgetSub}>Check your active schedules</Text>
              </TouchableOpacity>
            </View>

              <View style={styles.section}>
                <View style={styles.rewardHeaderRow}>
                  <Text style={[styles.sectionHeader, { marginBottom: 0, marginLeft: 0, flexShrink: 1 }]} numberOfLines={1}>New Broadcasted Orders</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                    <TouchableOpacity
                      style={styles.newBtn}
                      onPress={() => setModalVisible(true)}
                    >
                      <Text style={styles.newBtnText}>New</Text>
                      {newBroadcastedOrders.length > 0 && (
                        <View style={styles.newBadge}>
                          <Text style={styles.newBadgeText}>{newBroadcastedOrders.length}</Text>
                        </View>
                      )}
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.seeAllBtn}
                      onPress={() => navigation.navigate('BrodcastedOrder')}
                    >
                      <Text style={styles.seeAllText}>See All</Text>
                    </TouchableOpacity>
                  </View>
                </View>

              {broadcastedOrders.length === 0 ? (
                <View style={styles.emptyBroadcast}>
                  <MaterialCommunityIcons name="clipboard-search-outline" size={40} color={COLORS.muted} />
                  <Text style={styles.emptyBroadcastText}>No new orders broadcasted yet</Text>
                </View>
              ) : (
                <GestureHandlerFlatList
                  data={broadcastedOrders}
                  renderItem={renderBroadcastItem}
                  keyExtractor={item => item.id}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingLeft: 20 }}
                />
              )}
            </View>

            {/* Daily Rewards Section */}
            <View style={styles.section}>
              <View style={styles.rewardHeaderRow}>
                <Text style={[styles.sectionHeader, { marginBottom: 0, marginLeft: 0, flexShrink: 1 }]} numberOfLines={1}>Daily Rewards</Text>
                <View style={[styles.targetBadge, { flexShrink: 0 }]}>
                  <Text style={styles.targetBadgeText}>Today: {completedCount}/{totalTarget}</Text>
                </View>
              </View>

              <View style={styles.rewardList}>
                {(todayStats?.dailyRewards || DAILY_REWARDS).map((reward: any) => {
                  const progress = Math.min(completedCount / reward.target, 1);

                  return (
                    <View
                      key={reward.id}
                      style={[styles.rewardCard, { backgroundColor: '#fff', borderColor: '#f0f0f0' }]}
                    >
                      <View style={styles.rewardTop}>
                        <View style={[styles.levelBadge, { backgroundColor: reward.color + '20' }]}>
                          <MaterialCommunityIcons name={reward.icon as any} size={24} color={reward.color} />
                        </View>
                        <View style={{ flex: 1, marginLeft: 15 }}>
                          <Text style={styles.rewardCardTitle}>{reward.title}</Text>
                          <Text style={styles.rewardCardSub}>{reward.sub}</Text>
                        </View>
                        <View style={styles.priceTag}>
                          <Text style={styles.priceCurrency}>₹</Text>
                          <Text style={styles.priceValue}>{reward.reward}</Text>
                        </View>
                      </View>

                      <View style={styles.progressSection}>
                        <View style={styles.progressHeader}>
                          <Text style={styles.progressLabel}>Progress</Text>
                          <Text style={styles.progressValue}>{completedCount}/{reward.target}</Text>
                        </View>
                        <View style={styles.progressTrack}>
                          <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: reward.color }]} />
                        </View>
                      </View>

                      {reward.isClaimed ? (
                        <View style={[styles.claimButton, { backgroundColor: '#E0F2F1', borderColor: '#4DB6AC', borderWidth: 1 }]}>
                          <Text style={[styles.claimButtonText, { color: '#00796B' }]}>Claimed ✓</Text>
                        </View>
                      ) : reward.isClaimable ? (
                        <TouchableOpacity 
                          style={[styles.claimButton, { backgroundColor: reward.color }]}
                          onPress={() => claimRewardMutation.mutate(reward.level)}
                          disabled={claimRewardMutation.isPending}
                        >
                          <Text style={styles.claimButtonText}>Claim ₹{reward.reward}</Text>
                        </TouchableOpacity>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            </View>

            <View style={{ height: 120 }} />
          </BottomSheetScrollView>
        </BottomSheet>

        <NewOrderModal 
          visible={modalVisible}
          orders={newBroadcastedOrders}
          onDismiss={() => setModalVisible(false)}
        />
      </View>
    </GestureHandlerRootView>
  );
};

const mapStyle = [
  { featureType: 'administrative', elementType: 'labels.text.fill', stylers: [{ color: '#444444' }] },
  { featureType: 'landscape', elementType: 'all', stylers: [{ color: '#f2f2f2' }] },
  { featureType: 'poi', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'all', stylers: [{ saturation: -100 }, { lightness: 45 }] },
  { featureType: 'road.highway', elementType: 'all', stylers: [{ visibility: 'simplified' }] },
  { featureType: 'road.arterial', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', elementType: 'all', stylers: [{ visibility: 'off' }] },
  { featureType: 'water', elementType: 'all', stylers: [{ color: '#cde2e5' }, { visibility: 'on' }] },
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  map: { ...StyleSheet.absoluteFillObject },

  // Custom Map Marker
  mapMarker: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  bigRadarCircle: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(135, 25, 198, 0.05)',
  },
  searchingLabel: {
    position: 'absolute',
    bottom: '40%',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  searchingText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  mapMarkerInner: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },

  // Floating Control Panel
  controlPanel: {
    position: 'absolute',
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 10,
    zIndex: 100,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.secondary,
  },
  greeting: {
    fontSize: 12,
    color: COLORS.muted,
  },
  profileName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  onlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  onlineButtonText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: '#f5f5f5',
    marginVertical: 16,
  },
  quickBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickItem: {
    alignItems: 'center',
  },
  quickLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 4,
    fontWeight: '600',
  },

  // Warning Section
  warningSection: {
    position: 'absolute',
    left: 15,
    right: 15,
    zIndex: 90,
  },

  // Dashboard / Bottom Sheet
  bottomSheetContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
  },
  bottomSheetIndicator: {
    backgroundColor: '#E0E0E0',
    width: 44,
  },
  dashboardScroll: {
    paddingTop: 12,
  },
  snapshotGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  snapshotCard: {
    width: (width - 55) / 2,
    padding: 18,
    borderRadius: 24,
    alignItems: 'flex-start',
  },
  snapshotValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginTop: 10,
  },
  snapshotLabel: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '600',
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginLeft: 20,
    marginBottom: 16,
  },
  actionCardRow: {
    width: width - 40,
    padding: 18,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  actionCardSub: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.6)',
  },
  widgetGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  widget: {
    width: (width - 55) / 2,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  widgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  widgetTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  widgetSub: {
    fontSize: 12,
    color: COLORS.muted,
  },
  rewardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  targetBadge: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  targetBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  rewardList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  rewardCard: {
    width: '100%',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  rewardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  levelBadge: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rewardCardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  rewardCardSub: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
  },
  priceTag: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  priceCurrency: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 2,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primary,
    marginLeft: 2,
  },
  progressSection: {
    marginTop: 10,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.muted,
  },
  progressValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#F1F5F9',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  seeAllBtn: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  newBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  newBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  newBadge: {
    backgroundColor: COLORS.highlight,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  newBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  emptyBroadcast: {
    backgroundColor: '#F8FAFC',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  emptyBroadcastText: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 8,
    fontWeight: '600',
  },
  broadcastCard: {
    width: 300,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    marginRight: 18,
    marginVertical: 10,
    // Premium Shadow
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.02)',
  },
  broadcastHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  orderBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  broadcastOrderNo: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primary,
    marginLeft: 6,
  },
  broadcastStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  broadcastStatusText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  broadcastContent: {
    marginBottom: 18,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  locLabel: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  broadcastLoc: {
    fontSize: 13,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  connectorLine: {
    width: 2,
    height: 15,
    backgroundColor: '#F1F5F9',
    marginLeft: 15,
    marginVertical: 4,
  },
  broadcastFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#F8FAFC',
    paddingTop: 15,
  },
  earningsLabel: {
    fontSize: 10,
    color: COLORS.muted,
    fontWeight: '600',
    marginBottom: 4,
  },
  broadcastPrice: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  timeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  broadcastTime: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: '700',
    marginLeft: 4,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    alignItems: 'center',
  },
  claimButton: {
    marginTop: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  claimButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
});

export default App;
