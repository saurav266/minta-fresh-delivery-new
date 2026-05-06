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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { format, startOfDay, endOfDay } from 'date-fns';
import { COLORS } from '../../themes/theme';
import { useDeliveryBroadcastedOrders } from '../../api/hooks/useOrder';
import {
  OrderStatus,
  BroadcastStatus,
  DeliveryBroadcastItem,
  DeliveryBroadcastFilter,
} from '../../types/order.types';
import { parseToDecimal } from '../../utils/utils';
import { OrderCard } from '../../components/order/OrderCard';


const BrodcastedOrder = () => {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'New', 'Ongoing', 'Upcoming', 'Delivered'];

  // Dynamic filters based on active tab
  const getQueryFilters = (): DeliveryBroadcastFilter => {
    const today = new Date();
    const start = startOfDay(today).toISOString();
    const end = endOfDay(today).toISOString();

    const baseFilters = {
      startDate: start,
      endDate: end,
    };

    switch (activeTab) {
      case 'New':
        return { broadcastStatus: BroadcastStatus.PENDING };
      case 'Ongoing':
        return {
          ...baseFilters,
          broadcastStatus: BroadcastStatus.ACCEPTED,
          orderStatus: OrderStatus.OUT_FOR_DELIVERY,
        };
      case 'Delivered':
        return {
          ...baseFilters,
          broadcastStatus: BroadcastStatus.ACCEPTED,
          orderStatus: OrderStatus.DELIVERED,
        };
      case 'Upcoming':
        return {
          ...baseFilters,
          broadcastStatus: BroadcastStatus.ACCEPTED,
        };
      default:
        return baseFilters;
    }
  };

  // Fetch Broadcasts for the current tab's filters
  const {
    data: broadcastData,
    isLoading,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useDeliveryBroadcastedOrders(getQueryFilters());

  console.log('broadcast data', broadcastData);

  const allBroadcasts =
    broadcastData?.pages.flatMap(page => page.data.broadcasts) || [];

  const getFilteredData = (): DeliveryBroadcastItem[] => {
    switch (activeTab) {
      case 'All':
        return allBroadcasts;
      case 'New':
        return allBroadcasts.filter(b => b.status === BroadcastStatus.PENDING);
      case 'Ongoing':
        return allBroadcasts.filter(
          b =>
            b.status === BroadcastStatus.ACCEPTED &&
            b.order.status === OrderStatus.OUT_FOR_DELIVERY,
        );
      case 'Upcoming':
        return allBroadcasts.filter(
          b =>
            b.status === BroadcastStatus.ACCEPTED &&
            b.order.status !== OrderStatus.OUT_FOR_DELIVERY &&
            b.order.status !== OrderStatus.DELIVERED,
        );
      case 'Delivered':
        return allBroadcasts.filter(
          b =>
            b.status === BroadcastStatus.ACCEPTED &&
            b.order.status === OrderStatus.DELIVERED,
        );
      default:
        return [];
    }
  };

  const filteredData = getFilteredData();

  const handleRefresh = () => {
    refetch();
  };

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const renderItem = (item: DeliveryBroadcastItem) => {
    return (
      <OrderCard 
        key={item.id} 
        item={item} 
        onPress={() => navigation.navigate('OrderDetails', { orderId: item.orderId })} 
      />
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerSubtitle}>BROADCASTED</Text>
          <Text style={styles.headerTitle}>Delivery Orders</Text>
        </View>
      </View>

      <View style={styles.tabContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScroll}
        >
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === tab && styles.tabLabelActive,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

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
            <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
          }
          onScroll={({ nativeEvent }) => {
            const { layoutMeasurement, contentOffset, contentSize } =
              nativeEvent;
            const isCloseToBottom =
              layoutMeasurement.height + contentOffset.y >=
              contentSize.height - 50;
            if (isCloseToBottom) handleLoadMore();
          }}
          scrollEventThrottle={400}
        >
          {filteredData.length === 0 ? (
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons
                name="clipboard-text-outline"
                size={60}
                color={COLORS.muted}
              />
              <Text style={styles.emptyText}>
                No orders found in this category
              </Text>
            </View>
          ) : (
            filteredData.map(renderItem)
          )}

          {isFetchingNextPage && (
            <View style={{ paddingVertical: 20 }}>
              <ActivityIndicator size="small" color={COLORS.primary} />
            </View>
          )}

          <View style={{ height: 100 }} />
        </ScrollView>
      )}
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
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
    backgroundColor: '#fff',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  headerSubtitle: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.muted,
    letterSpacing: 1.5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  tabContainer: {
    backgroundColor: '#fff',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  tabScroll: {
    paddingHorizontal: 20,
    gap: 10,
  },
  tabBtn: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    minWidth: 100,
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
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.muted,
    marginTop: 20,
    textAlign: 'center',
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

export default BrodcastedOrder;
