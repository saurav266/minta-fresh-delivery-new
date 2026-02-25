// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   StatusBar,
//   Switch,
//   Dimensions,
//   RefreshControl, // Imported to help center offline content
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import { COLORS } from '../../themes/theme';
// import { useAuth } from '../../context/AuthContext';
// import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';

// const { height } = Dimensions.get('window');

// const DeliveryPartnerApp = () => {
//   // Simple local state, not syncing with backend
//   const [isOnline, setIsOnline] = useState(true);
//   const [activeTab, setActiveTab] = useState('All');

//   const tabs = ['All', 'New', 'Ongoing', 'Completed'];

//   const orders = [
//     {
//       id: '67890',
//       title: 'Delivery to Jane Doe',
//       status: 'ACTIVE',
//       statusColor: '#10B981',
//       statusBg: '#D1FAE5',
//       pickup: 'Butcher Shop A',
//       dropoff: '456 Oak Avenue',
//       earnings: '$8.50',
//       hasMap: false,
//       actions: ['navigate', 'call'],
//     },
//     {
//       id: '12345',
//       title: "Meat Lovers' Feast",
//       status: 'NEW',
//       statusColor: '#D97706',
//       statusBg: '#FEF3C7',
//       pickup: 'The Grand Butchery',
//       dropoff: '123 Maple St.',
//       earnings: '$12.00',
//       hasMap: true,
//       timer: '00:45',
//       actions: ['reject', 'accept'],
//     },
//     {
//       id: '54321',
//       title: 'Family BBQ Pack',
//       status: 'ACCEPTED',
//       statusColor: '#3B82F6',
//       statusBg: '#DBEAFE',
//       pickup: 'Savory Meats Co.',
//       dropoff: '789 Pine Lane',
//       earnings: '$9.75',
//       hasMap: false,
//       actions: ['start'],
//     },
//     {
//       id: '11223',
//       title: 'Chicken Wings Special',
//       status: 'MISSED',
//       statusColor: '#EF4444',
//       statusBg: '#FEE2E2',
//       pickup: 'The Chicken Coop',
//       time: '08:30 PM',
//       hasMap: false,
//       actions: [],
//       opacity: 0.6,
//     },
//   ];

//   const user = useAuth();

//   const {data: deliveryPartner, refetch, isLoading} = useDeliveryPartner(user.deliveryId!);

//   const handleRefresh = () => {
//     refetch();
//   };

//   return (
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.headerLeft}>
//           <View style={styles.profileImage}>
//             <Image
//               source={{ uri: deliveryPartner?.data.image?.url }}
//               style={styles.profileImageInner}
//             />
//           </View>
//           <View>
//             <Text style={styles.welcomeText}>Welcome Back,</Text>
//             <Text style={styles.userName}>{deliveryPartner?.data.name}</Text>
//           </View>
//         </View>
//         <TouchableOpacity style={styles.notificationButton}>
//           <Icon name="notifications" size={24} color={COLORS.textSecondary} />
//           <View style={styles.notificationDot} />
//         </TouchableOpacity>
//       </View>

//       <ScrollView
//         style={styles.scrollView}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//         refreshControl={
//           <RefreshControl
//             refreshing={isLoading}
//             onRefresh={handleRefresh}
//           />
//         }
//       >
//         {/* Online/Offline Toggle Card */}
//         <View style={[styles.statusCard, !isOnline && styles.statusCardOffline]}>
//           <View style={styles.statusLeft}>
//             <View
//               style={[
//                 styles.statusIcon,
//                 !isOnline && { backgroundColor: '#9CA3AF' }, // Grey when offline
//               ]}
//             >
//               <Icon
//                 name={isOnline ? 'power-settings-new' : 'power-off'}
//                 size={28}
//                 color={COLORS.white}
//               />
//             </View>
//             <View>
//               <Text style={styles.statusTitle}>
//                 {isOnline ? "You're Online" : "You're Offline"}
//               </Text>
//               <Text style={styles.statusSubtitle}>
//                 {isOnline ? 'Available for new orders' : 'Go online to start earning'}
//               </Text>
//             </View>
//           </View>
//           <Switch
//             value={isOnline}
//             onValueChange={setIsOnline}
//             trackColor={{ false: '#D1D5DB', true: COLORS.primary }}
//             thumbColor={COLORS.white}
//             ios_backgroundColor="#D1D5DB"
//           />
//         </View>

//         {/* CONDITIONAL RENDERING:
//             If isOnline is true, show Stats, Tabs, and Orders.
//             If isOnline is false, show nothing (or an offline placeholder).
//         */}
//         {isOnline ? (
//           <>
//             {/* Stats Grid */}
//             <View style={styles.statsGrid}>
//               <View style={styles.statItem}>
//                 <View style={[styles.statIcon, { backgroundColor: '#F3E8FB' }]}>
//                   <Icon
//                     name="account-balance-wallet"
//                     size={24}
//                     color={COLORS.primary}
//                   />
//                 </View>
//                 <Text style={styles.statLabel}>Today's Earning</Text>
//                 <Text style={[styles.statValue, { color: COLORS.primary }]}>
//                   $125.50
//                 </Text>
//               </View>
//               <View style={styles.statItem}>
//                 <View style={[styles.statIcon, { backgroundColor: '#FFEDD5' }]}>
//                   <Icon name="pending-actions" size={24} color="#F97316" />
//                 </View>
//                 <Text style={styles.statLabel}>Pending</Text>
//                 <Text style={styles.statValue}>3</Text>
//               </View>
//               <View style={styles.statItem}>
//                 <View style={[styles.statIcon, { backgroundColor: '#D1FAE5' }]}>
//                   <Icon name="task-alt" size={24} color="#10B981" />
//                 </View>
//                 <Text style={styles.statLabel}>Completed</Text>
//                 <Text style={styles.statValue}>12</Text>
//               </View>
//             </View>

//             {/* Tabs */}
//             <ScrollView
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               style={styles.tabsContainer}
//               contentContainerStyle={styles.tabsContent}
//             >
//               {tabs.map((tab) => (
//                 <TouchableOpacity
//                   key={tab}
//                   style={[
//                     styles.tab,
//                     activeTab === tab && styles.activeTab,
//                   ]}
//                   onPress={() => setActiveTab(tab)}
//                 >
//                   <Text
//                     style={[
//                       styles.tabText,
//                       activeTab === tab && styles.activeTabText,
//                     ]}
//                   >
//                     {tab}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>

//             {/* Orders List */}
//             <View style={styles.ordersContainer}>
//               {orders.map((order) => (
//                 <View
//                   key={order.id}
//                   style={[
//                     styles.orderCard,
//                     order.opacity && { opacity: order.opacity },
//                   ]}
//                 >
//                   {order.hasMap && (
//                     <Image
//                       source={{
//                         uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs_v4Vlt80uzv3exiiA7-eAKnWpFtTad17vYsm-Sm-pyfoOpYITzNnsC8U4dnXEfQgoFz_zVWDB5TQzGDWluWlqqmnIJW8uz9QoAauXh0ytBD91fFBZvGjuWCxVPOwqxSG6Z9X_dnog2DFtrWTdhViIb3WZfBcyliNEGEHGglUKVBvcNACWC7LbC-mf3GZV6v_3z-SrIMsOn88HBUDueSKLP6vLCC79W6ZGlJtuUiJUxhzI7lU4Wi0DmKq7rsfgMaHLwRPaLmbow',
//                       }}
//                       style={styles.mapImage}
//                       resizeMode="cover"
//                     />
//                   )}

//                   <View style={styles.orderContent}>
//                     <View style={styles.orderHeader}>
//                       <View>
//                         <Text style={styles.orderTitle}>{order.title}</Text>
//                         <Text style={styles.orderId}>#{order.id}</Text>
//                       </View>
//                       <View
//                         style={[
//                           styles.statusBadge,
//                           { backgroundColor: order.statusBg },
//                         ]}
//                       >
//                         <Text
//                           style={[
//                             styles.statusText,
//                             { color: order.statusColor },
//                           ]}
//                         >
//                           {order.status}
//                         </Text>
//                       </View>
//                     </View>

//                     {order.timer && (
//                       <View style={styles.timerContainer}>
//                         <Text style={styles.timerLabel}>Accept within:</Text>
//                         <Text style={styles.timerValue}>{order.timer}</Text>
//                       </View>
//                     )}

//                     <View style={styles.orderDetails}>
//                       <View style={styles.orderDetailRow}>
//                         <Icon
//                           name="storefront"
//                           size={20}
//                           color={COLORS.muted}
//                         />
//                         <Text style={styles.orderDetailText}>
//                           <Text style={styles.orderDetailLabel}>Pickup:</Text>{' '}
//                           {order.pickup}
//                         </Text>
//                       </View>
//                       {order.dropoff && (
//                         <View style={styles.orderDetailRow}>
//                           <Icon name="place" size={20} color={COLORS.muted} />
//                           <Text style={styles.orderDetailText}>
//                             <Text style={styles.orderDetailLabel}>Dropoff:</Text>{' '}
//                             {order.dropoff}
//                           </Text>
//                         </View>
//                       )}
//                       {order.earnings && (
//                         <View style={styles.orderDetailRow}>
//                           <Icon
//                             name="payments"
//                             size={20}
//                             color={COLORS.muted}
//                           />
//                           <Text style={styles.orderDetailText}>
//                             <Text style={styles.orderDetailLabel}>Earnings:</Text>{' '}
//                             {order.earnings}
//                           </Text>
//                         </View>
//                       )}
//                       {order.time && (
//                         <View style={styles.orderDetailRow}>
//                           <Icon
//                             name="schedule"
//                             size={20}
//                             color={COLORS.muted}
//                           />
//                           <Text style={styles.orderDetailText}>
//                             Time: {order.time}
//                           </Text>
//                         </View>
//                       )}
//                     </View>

//                     {order.actions.length > 0 && (
//                       <View style={styles.actionsContainer}>
//                         {order.actions.includes('navigate') && (
//                           <>
//                             <TouchableOpacity style={styles.primaryButton}>
//                               <Icon
//                                 name="navigation"
//                                 size={20}
//                                 color={COLORS.white}
//                               />
//                               <Text style={styles.primaryButtonText}>
//                                 Navigate
//                               </Text>
//                             </TouchableOpacity>
//                             <TouchableOpacity style={styles.callButton}>
//                               <Icon
//                                 name="call"
//                                 size={20}
//                                 color={COLORS.primary}
//                               />
//                             </TouchableOpacity>
//                           </>
//                         )}
//                         {order.actions.includes('reject') && (
//                           <>
//                             <TouchableOpacity style={styles.secondaryButton}>
//                               <Text style={styles.secondaryButtonText}>
//                                 Reject
//                               </Text>
//                             </TouchableOpacity>
//                             <TouchableOpacity style={styles.primaryButton}>
//                               <Text style={styles.primaryButtonText}>
//                                 Accept
//                               </Text>
//                             </TouchableOpacity>
//                           </>
//                         )}
//                         {order.actions.includes('start') && (
//                           <TouchableOpacity style={styles.primaryButtonFull}>
//                             <Text style={styles.primaryButtonText}>
//                               Start Delivery
//                             </Text>
//                           </TouchableOpacity>
//                         )}
//                       </View>
//                     )}
//                   </View>
//                 </View>
//               ))}
//             </View>
//           </>
//         ) : (
//           /* Offline Placeholder */
//           <View style={styles.offlineContainer}>
//             <Icon name="location-off" size={80} color="#D1D5DB" />
//             <Text style={styles.offlineText}>You are currently offline</Text>
//             <Text style={styles.offlineSubText}>
//               Turn on your availability to see new orders and earnings.
//             </Text>
//           </View>
//         )}
//       </ScrollView>

//       {/* Bottom Navigation */}
//       <View style={styles.bottomNav}>
//         <TouchableOpacity style={styles.navItem}>
//           <Icon name="home" size={24} color={COLORS.primary} />
//           <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.navItem}>
//           <Icon name="account-balance-wallet" size={24} color={COLORS.muted} />
//           <Text style={styles.navText}>Earnings</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.navItem}>
//           <Icon name="history" size={24} color={COLORS.muted} />
//           <Text style={styles.navText}>History</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.navItem}>
//           <Icon name="person" size={24} color={COLORS.muted} />
//           <Text style={styles.navText}>Profile</Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 16,
//     paddingBottom: 12,
//     backgroundColor: COLORS.background,
//   },
//   headerLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   profileImage: {
//     width: 48,
//     height: 48,
//     borderRadius: 24,
//     borderWidth: 2,
//     borderColor: 'rgba(146, 53, 208, 0.2)',
//     overflow: 'hidden',
//   },
//   profileImageInner: {
//     width: '100%',
//     height: '100%',
//   },
//   welcomeText: {
//     fontSize: 14,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//   },
//   userName: {
//     fontSize: 20,
//     fontWeight: '800',
//     color: COLORS.textPrimary,
//   },
//   notificationButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     backgroundColor: COLORS.white,
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//     elevation: 3,
//     position: 'relative',
//   },
//   notificationDot: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: '#EF4444',
//     borderWidth: 2,
//     borderColor: COLORS.white,
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     paddingHorizontal: 16,
//     paddingBottom: 112,
//     gap: 20,
//     minHeight: height * 0.7, // Ensures offline content can be centered nicely
//   },
//   statusCard: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#F3E8FB',
//     borderRadius: 12,
//     padding: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//     elevation: 2,
//   },
//   statusCardOffline: {
//     backgroundColor: '#F3F4F6', // Lighter grey when offline
//   },
//   statusLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 16,
//     flex: 1,
//   },
//   statusIcon: {
//     width: 48,
//     height: 48,
//     borderRadius: 24,
//     backgroundColor: COLORS.primary,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   statusTitle: {
//     fontSize: 16,
//     fontWeight: '800',
//     color: COLORS.textPrimary,
//   },
//   statusSubtitle: {
//     fontSize: 14,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//     marginTop: 2,
//   },
//   offlineContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 60,
//     gap: 12,
//   },
//   offlineText: {
//     fontSize: 18,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//   },
//   offlineSubText: {
//     fontSize: 14,
//     color: COLORS.muted,
//     textAlign: 'center',
//     maxWidth: '70%',
//     lineHeight: 20,
//   },
//   statsGrid: {
//     flexDirection: 'row',
//     backgroundColor: COLORS.white,
//     borderRadius: 12,
//     padding: 16,
//     gap: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//     elevation: 2,
//   },
//   statItem: {
//     flex: 1,
//     alignItems: 'center',
//     gap: 8,
//   },
//   statIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   statLabel: {
//     fontSize: 12,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//     textAlign: 'center',
//   },
//   statValue: {
//     fontSize: 16,
//     fontWeight: '800',
//     color: COLORS.textPrimary,
//   },
//   tabsContainer: {
//     marginTop: 8,
//     marginHorizontal: -16,
//   },
//   tabsContent: {
//     paddingHorizontal: 16,
//     gap: 12,
//   },
//   tab: {
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 9999,
//     backgroundColor: COLORS.white,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//     elevation: 2,
//   },
//   activeTab: {
//     backgroundColor: COLORS.primary,
//     shadowOpacity: 0.15,
//   },
//   tabText: {
//     fontSize: 14,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//   },
//   activeTabText: {
//     color: COLORS.white,
//   },
//   ordersContainer: {
//     gap: 16,
//     marginTop: 4,
//   },
//   orderCard: {
//     backgroundColor: COLORS.white,
//     borderRadius: 12,
//     overflow: 'hidden',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//     elevation: 2,
//   },
//   mapImage: {
//     width: '100%',
//     aspectRatio: 16 / 7,
//   },
//   orderContent: {
//     padding: 16,
//     gap: 16,
//   },
//   orderHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//   },
//   orderTitle: {
//     fontSize: 16,
//     fontWeight: '800',
//     color: COLORS.textPrimary,
//   },
//   orderId: {
//     fontSize: 14,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//     marginTop: 2,
//   },
//   statusBadge: {
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     borderRadius: 9999,
//   },
//   statusText: {
//     fontSize: 12,
//     fontWeight: '800',
//   },
//   timerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderTopWidth: 1,
//     borderBottomWidth: 1,
//     borderColor: '#F3F4F6',
//     paddingVertical: 10,
//   },
//   timerLabel: {
//     fontSize: 14,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//   },
//   timerValue: {
//     fontSize: 18,
//     fontWeight: '800',
//     color: '#EF4444',
//   },
//   orderDetails: {
//     gap: 8,
//     borderTopWidth: 1,
//     borderColor: '#F3F4F6',
//     paddingTop: 12,
//   },
//   orderDetailRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   orderDetailText: {
//     fontSize: 14,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//     flex: 1,
//   },
//   orderDetailLabel: {
//     fontWeight: '800',
//     color: COLORS.textPrimary,
//   },
//   actionsContainer: {
//     flexDirection: 'row',
//     gap: 12,
//     marginTop: 8,
//   },
//   primaryButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: COLORS.primary,
//     borderRadius: 9999,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     gap: 8,
//   },
//   primaryButtonFull: {
//     width: '100%',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: COLORS.primary,
//     borderRadius: 9999,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//   },
//   primaryButtonText: {
//     fontSize: 14,
//     fontWeight: '800',
//     color: COLORS.white,
//   },
//   secondaryButton: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#E5E7EB',
//     borderRadius: 9999,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//   },
//   secondaryButtonText: {
//     fontSize: 14,
//     fontWeight: '800',
//     color: COLORS.textSecondary,
//   },
//   callButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     backgroundColor: '#F3E8FB',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   bottomNav: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     backgroundColor: 'rgba(255, 255, 255, 0.9)',
//     borderTopWidth: 1,
//     borderTopColor: '#E5E7EB',
//     paddingTop: 12,
//     paddingBottom: 12,
//     paddingHorizontal: 16,
//   },
//   navItem: {
//     alignItems: 'center',
//     gap: 4,
//   },
//   navText: {
//     fontSize: 12,
//     fontWeight: '800',
//     color: COLORS.muted,
//   },
//   navTextActive: {
//     color: COLORS.primary,
//   },
// });

// export default DeliveryPartnerApp;

import React, {
  useRef,
  useMemo,
  useState,
  useEffect,
  useCallback,
} from 'react';
import 'react-native-gesture-handler';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Platform,
  FlatList,
  SafeAreaView, // <--- Added Import
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

// --- TYPES ---
type WarningItem = {
  id: string;
  title: string;
  sub: string;
  icon: string;
  btn: string;
  color: string;
};
type TopSlideItem = {
  id: string;
  bgColor: string;
  type: string;
  title: string;
  sub: string;
  tag?: string;
  icon?: string;
  btnText?: string;
  highlight?: string;
};
type ReferralItem = {
  id: string;
  title: string;
  sub: string;
  tag: string;
  color: string;
};

// --- DATA & CONFIGURATION ---

const MAP_REGION = {
  latitude: 23.3441,
  longitude: 85.3096,
  latitudeDelta: 0.012,
  longitudeDelta: 0.012,
};

// Data for Warning Banner Slider
const WARNING_SLIDES: WarningItem[] = [
  {
    id: 'w1',
    title: 'Submit bank details',
    sub: 'Bank required for payouts',
    icon: 'bank-transfer',
    btn: 'Submit',
    color: '#F4D03F', // Yellow
  },
  {
    id: 'w2',
    title: 'Upload Driving License',
    sub: 'Verification pending',
    icon: 'card-account-details',
    btn: 'Upload',
    color: '#FFCCBC', // Light Orange
  },
  {
    id: 'w3',
    title: 'Complete Training',
    sub: '2 modules remaining',
    icon: 'school',
    btn: 'Start',
    color: '#BBDEFB', // Light Blue
  },
];

// Data for Top Carousel Slider
const TOP_SLIDES: TopSlideItem[] = [
  {
    id: '1',
    bgColor: '#512DA8',
    type: 'referral',
    title: '₹7,000 referral bonus',
    sub: 'Refer your friends now',
    tag: 'NEW',
    icon: 'people',
  },
  {
    id: '2',
    bgColor: '#4E342E',
    type: 'work',
    title: 'Work for 2 days',
    sub: 'to get Zomato bag',
    btnText: 'Know more',
  },
  {
    id: '3',
    bgColor: '#1565C0',
    type: 'earn',
    title: 'Earn ₹75,000 in 60 nights',
    sub: 'Valid from 6pm - 4am',
    highlight: '₹75,000',
  },
];

// Data for Bottom Referral Banner Slider
const REFERRAL_BANNER_SLIDES: ReferralItem[] = [
  {
    id: 'r1',
    title: 'Win up to ₹5,000',
    sub: 'Refer a friend',
    tag: 'LIVE NOW',
    color: '#2ECC71',
  },
  {
    id: 'r2',
    title: 'Weekend Bonus ₹2,000',
    sub: 'Refer a friend today',
    tag: 'LIMITED',
    color: '#27AE60',
  },
];

const App = () => {
  // --- REFS ---
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['15%', '88%'], []);

  const topListRef = useRef<FlatList>(null);
  const referListRef = useRef<FlatList>(null);
  const warningListRef = useRef<FlatList>(null);

  // --- STATE ---
  const [topIndex, setTopIndex] = useState(0);
  const [referIndex, setReferIndex] = useState(0);
  const [warningIndex, setWarningIndex] = useState(0);

  // --- SLIDER 1: TOP CAROUSEL LOGIC ---
  useEffect(() => {
    const interval = setInterval(() => {
      setTopIndex(prevIndex => {
        const nextIndex =
          prevIndex === TOP_SLIDES.length - 1 ? 0 : prevIndex + 1;
        if (topListRef.current) {
          topListRef.current.scrollToIndex({
            index: nextIndex,
            animated: true,
          });
        }
        return nextIndex;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // --- SLIDER 2: REFERRAL BANNER LOGIC ---
  useEffect(() => {
    const interval = setInterval(() => {
      setReferIndex(prevIndex => {
        const nextIndex =
          prevIndex === REFERRAL_BANNER_SLIDES.length - 1 ? 0 : prevIndex + 1;
        if (referListRef.current) {
          referListRef.current.scrollToIndex({
            index: nextIndex,
            animated: true,
          });
        }
        return nextIndex;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // --- SLIDER 3: WARNING BANNER LOGIC ---
  useEffect(() => {
    const interval = setInterval(() => {
      setWarningIndex(prevIndex => {
        const nextIndex =
          prevIndex === WARNING_SLIDES.length - 1 ? 0 : prevIndex + 1;
        if (warningListRef.current) {
          warningListRef.current.scrollToIndex({
            index: nextIndex,
            animated: true,
          });
        }
        return nextIndex;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // --- RENDERERS ---

  const renderTopItem = useCallback(({ item }: { item: TopSlideItem }) => {
    return (
      <View style={[styles.promoCard, { backgroundColor: item.bgColor }]}>
        <View style={styles.promoTextContainer}>
          {item.tag && (
            <View style={styles.promoTag}>
              <Text style={styles.promoTagText}>{item.tag}</Text>
            </View>
          )}
          {item.type === 'earn' ? (
            <Text style={styles.promoTitle}>
              Earn <Text style={{ color: '#69F0AE' }}>{item.highlight}</Text>
            </Text>
          ) : (
            <Text style={styles.promoTitle}>{item.title}</Text>
          )}
          <Text style={styles.promoSub}>
            {item.sub}{' '}
            {item.type === 'referral' && (
              <Ionicons name="arrow-forward" size={12} />
            )}
          </Text>
        </View>
        {item.type === 'referral' && (
          <View style={styles.promoIconRight}>
            <Ionicons name="people" size={40} color="rgba(255,255,255,0.2)" />
          </View>
        )}
        {item.type === 'work' && (
          <TouchableOpacity style={styles.knowMoreBtn}>
            <Text style={styles.knowMoreText}>{item.btnText}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }, []);

  const renderReferralItem = useCallback(({ item }: { item: ReferralItem }) => {
    return (
      <View style={{ width: width, alignItems: 'center', paddingVertical: 5 }}>
        <View style={[styles.referBannerCard, { backgroundColor: item.color }]}>
          <View style={{ flex: 1 }}>
            <View style={styles.liveTag}>
              <Text style={styles.liveText}>{item.tag}</Text>
            </View>
            <Text style={styles.referTitle}>{item.title}</Text>
            <Text style={styles.referSub}>{item.sub}</Text>
            <TouchableOpacity style={styles.referBtn}>
              <Text style={[styles.referBtnText, { color: item.color }]}>
                Refer now
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.spinWheel}>
            <MaterialCommunityIcons name="pinwheel" size={60} color="#FBC02D" />
            <View style={styles.spinTag}>
              <Text style={styles.spinTagText}>SPIN & WIN</Text>
            </View>
          </View>
        </View>
      </View>
    );
  }, []);

  const renderWarningItem = useCallback(({ item }: { item: WarningItem }) => {
    return (
      <View
        style={[styles.warningBannerSlide, { backgroundColor: item.color }]}
      >
        <View style={styles.warningContent}>
          <MaterialCommunityIcons
            name={item.icon}
            size={20}
            color="#333"
            style={{ marginRight: 10 }}
          />
          <View>
            <Text style={styles.warningTitle}>{item.title}</Text>
            <Text style={styles.warningSubtitle}>{item.sub}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>{item.btn}</Text>
        </TouchableOpacity>
      </View>
    );
  }, []);

  // --- LAYOUT HELPERS ---
  const ITEM_WIDTH_TOP = width - 40;
  const getItemLayoutTop = (_: any, index: number) => ({
    length: ITEM_WIDTH_TOP,
    offset: ITEM_WIDTH_TOP * index,
    index,
  });

  const ITEM_WIDTH_FULL = width;
  const getItemLayoutFull = (_: any, index: number) => ({
    length: ITEM_WIDTH_FULL,
    offset: ITEM_WIDTH_FULL * index,
    index,
  });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle="dark-content"
        />

        {/* MAP BACKGROUND - WRAPPED WITH SAFEAREAVIEW */}
        <SafeAreaView style={styles.map}>
          <MapView
            provider={PROVIDER_GOOGLE}
            style={{ flex: 1 }}
            initialRegion={MAP_REGION}
            customMapStyle={mapStyle}
          >
            <Marker coordinate={MAP_REGION}>
              <View style={styles.locationMarkerOuter}>
                <View style={styles.locationMarkerInner} />
              </View>
            </Marker>
          </MapView>
        </SafeAreaView>

        {/* HEADER */}
        <View style={styles.fixedHeaderContainer}>
          <View style={styles.header}>
            <View style={styles.offlineToggle}>
              <View style={styles.toggleCircle} />
              <Text style={styles.offlineText}>Offline</Text>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.headerIcon}>
                <MaterialCommunityIcons
                  name="siren"
                  size={24}
                  color="#E67E22"
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerIcon}>
                <Ionicons name="help-circle-outline" size={26} color="#333" />
              </TouchableOpacity>
              <Image
                source={{
                  uri: 'https://randomuser.me/api/portraits/men/32.jpg',
                }}
                style={styles.profileImage}
              />
            </View>
          </View>

          {/* --- NEW WARNING BANNER SLIDER --- */}
          <View style={styles.warningContainer}>
            <FlatList
              ref={warningListRef}
              data={WARNING_SLIDES}
              renderItem={renderWarningItem}
              keyExtractor={item => item.id}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              getItemLayout={getItemLayoutFull}
              snapToInterval={width}
              decelerationRate="fast"
              onScrollToIndexFailed={info => {
                const wait = new Promise(resolve => setTimeout(resolve, 500));
                wait.then(() => {
                  warningListRef.current?.scrollToIndex({
                    index: info.index,
                    animated: true,
                  });
                });
              }}
            />
          </View>
        </View>

        {/* BOTTOM SHEET */}
        <BottomSheet
          ref={bottomSheetRef}
          index={1}
          snapPoints={snapPoints}
          handleIndicatorStyle={styles.sheetHandle}
          backgroundStyle={styles.bottomSheetBg}
        >
          <BottomSheetScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* --- 1. TOP ANIMATION SLIDER --- */}
            <View style={{ height: 100 }}>
              <FlatList
                ref={topListRef}
                data={TOP_SLIDES}
                renderItem={renderTopItem}
                keyExtractor={item => item.id}
                horizontal
                pagingEnabled={false}
                snapToInterval={ITEM_WIDTH_TOP}
                decelerationRate="fast"
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.carouselContainer}
                getItemLayout={getItemLayoutTop}
                onScrollToIndexFailed={info => {
                  const wait = new Promise(resolve => setTimeout(resolve, 500));
                  wait.then(() => {
                    topListRef.current?.scrollToIndex({
                      index: info.index,
                      animated: true,
                    });
                  });
                }}
              />
            </View>

            {/* LOCK CARD */}
            <View style={styles.lockCard}>
              <View style={styles.lockHeader}>
                <Text style={styles.lockAmount}>
                  ₹100{' '}
                  <MaterialCommunityIcons name="lock" size={24} color="#fff" />
                </Text>
                <Text style={styles.lockDesc}>
                  Complete 1 order to unlock ₹100
                </Text>
                <View style={styles.lockDateRow}>
                  <MaterialCommunityIcons
                    name="clock-outline"
                    size={14}
                    color="#ccc"
                  />
                  <Text style={styles.lockDate}>
                    {' '}
                    Valid till 20 December 2025
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.goOnlineBtn}>
                <Text style={styles.goOnlineText}>
                  Go online <Ionicons name="arrow-forward" size={18} />
                </Text>
              </TouchableOpacity>
            </View>

            {/* ORANGE BANNER */}
            <View style={styles.orangeBanner}>
              <View style={{ flex: 1 }}>
                <Text style={styles.orangeTitle}>Earn up to ₹16,000</Text>
                <Text style={styles.orangeTitle}>in just 9 days</Text>
                <View style={styles.orangeTag}>
                  <Text style={styles.orangeTagText}>24th Dec - 1st Jan</Text>
                </View>
                <TouchableOpacity style={styles.bookGigsSmallBtn}>
                  <Text style={styles.bookGigsSmallText}>Book gigs</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.giftBox}>
                <Ionicons name="gift" size={45} color="#fff" />
                <View style={styles.peakBadge}>
                  <Text style={styles.peakText}>PEAK EARNING DAYS</Text>
                </View>
              </View>
            </View>

            {/* GIG DETAILS */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeaderRow}>
                <View style={styles.iconCircle}>
                  <Text style={{ fontWeight: 'bold', color: '#555' }}>g</Text>
                </View>
                <Text style={styles.sectionTitle}>Gig details</Text>
              </View>
              <Text style={styles.gigText}>Book gigs to deliver orders</Text>
            </View>

            {/* TODAY'S PROGRESS */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeaderRow}>
                <MaterialCommunityIcons
                  name="checkbox-marked-circle-outline"
                  size={22}
                  color="#555"
                />
                <Text style={styles.sectionTitle}> Today's progress</Text>
              </View>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>₹0</Text>
                  <Text style={styles.statSubLabel}>
                    Earnings <Ionicons name="arrow-forward" size={12} />
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>0</Text>
                  <Text style={styles.statSubLabel}>
                    Trips <Ionicons name="arrow-forward" size={12} />
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>00:00 hrs</Text>
                  <Text style={styles.statSubLabel}>
                    Time on orders <Ionicons name="arrow-forward" size={12} />
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>1 Gig</Text>
                  <Text style={styles.statSubLabel}>
                    History <Ionicons name="arrow-forward" size={12} />
                  </Text>
                </View>
              </View>
            </View>

            {/* VIDEO CARD */}
            <View style={styles.videoCard}>
              <View style={{ flex: 1, padding: 15 }}>
                <View style={styles.winterTag}>
                  <Text style={styles.winterTagText}>WINTER EARNINGS</Text>
                </View>
                <Text style={styles.videoTitle}>Kaun banega</Text>
                <Text style={styles.videoTitle}>Lakhpati</Text>
                <TouchableOpacity style={styles.videoBtn}>
                  <Text style={styles.videoBtnText}>Watch video</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.videoThumbnail}>
                <Ionicons name="play-circle" size={40} color="#fff" />
              </View>
            </View>

            {/* --- 2. REFERRAL BANNER SLIDER (Card Style) --- */}
            <View style={{ marginTop: 15 }}>
              <FlatList
                ref={referListRef}
                data={REFERRAL_BANNER_SLIDES}
                renderItem={renderReferralItem}
                keyExtractor={item => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                getItemLayout={getItemLayoutFull}
                snapToInterval={width}
                decelerationRate="fast"
                onScrollToIndexFailed={info => {
                  const wait = new Promise(resolve => setTimeout(resolve, 500));
                  wait.then(() => {
                    referListRef.current?.scrollToIndex({
                      index: info.index,
                      animated: true,
                    });
                  });
                }}
              />
            </View>

            {/* SPACER */}
            <View style={{ height: 100 }} />
          </BottomSheetScrollView>
        </BottomSheet>

        {/* BOTTOM NAV */}
        <View style={styles.bottomNav}>
          <View style={styles.navItem}>
            <MaterialCommunityIcons
              name="newspaper-variant-outline"
              size={24}
              color="#555"
            />
            <Text style={styles.navLabel}>Feed</Text>
          </View>
          <View style={styles.navItem}>
            <Ionicons name="wallet-outline" size={24} color="#555" />
            <Text style={styles.navLabel}>Pocket</Text>
          </View>
          <View style={styles.navItem}>
            <View style={styles.navHighlight}>
              <Text style={styles.navHighlightText}>g</Text>
            </View>
            <Text
              style={[styles.navLabel, { color: '#333', fontWeight: 'bold' }]}
            >
              Gigs
            </Text>
          </View>
          <View style={styles.navItem}>
            <MaterialCommunityIcons
              name="shopping-outline"
              size={24}
              color="#555"
            />
            <Text style={styles.navLabel}>Bazaar</Text>
          </View>
          <View style={styles.navItem}>
            <Ionicons name="notifications-outline" size={24} color="#555" />
            <Text style={styles.navLabel}>Updates</Text>
          </View>
        </View>
      </View>
    </GestureHandlerRootView>
  );
};

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  map: { ...StyleSheet.absoluteFillObject, marginBottom: 70 },
  locationMarkerOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(66, 133, 244, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationMarkerInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4285F4',
    borderWidth: 2,
    borderColor: '#fff',
  },

  // --- FIXED HEADER CSS ---
  fixedHeaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 50,
    zIndex: 100,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 3,
    // elevation: 4,
    // borderBottomLeftRadius: 10,
    // borderBottomRightRadius: 10,
    marginTop: -25,
    zIndex: 100,
  },
  offlineToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0E0E0',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  toggleCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#fff',
    marginRight: 8,
  },
  offlineText: { fontSize: 14, color: '#757575', fontWeight: '600' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  headerIcon: { marginRight: 15 },
  profileImage: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  // NEW STYLES FOR WARNING SLIDER
  warningContainer: {
    height: 60,
    marginTop: 0,
  },
  warningBannerSlide: {
    width: width,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    zIndex: 99,
  },
  warningContent: { flexDirection: 'row', alignItems: 'center' },
  warningTitle: { fontSize: 13, fontWeight: 'bold', color: '#000' },
  warningSubtitle: { fontSize: 11, color: '#333' },
  submitBtn: {
    backgroundColor: 'rgba(255,255,255,0.4)',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  submitBtnText: { fontSize: 11, fontWeight: 'bold', color: '#000' },

  // --- BOTTOM SHEET CSS ---
  bottomSheetBg: {
    backgroundColor: '#F5F5F5',
    // borderTopLeftRadius: 24,
    // borderTopRightRadius: 24,
    // borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    // shadowRadius: 6,
    elevation: 10,
  },
  sheetHandle: { backgroundColor: '#ccc', width: 45, height: 4, marginTop: 8 },
  scrollContent: { paddingVertical: 10 },

  // CAROUSEL
  carouselContainer: { paddingHorizontal: 10, marginBottom: 5 },
  promoCard: {
    width: width - 50,
    height: 90,
    borderRadius: 12,
    padding: 15,
    marginRight: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  promoTextContainer: { flex: 1, justifyContent: 'center' },
  promoTag: {
    backgroundColor: 'red',
    alignSelf: 'flex-start',
    paddingHorizontal: 5,
    borderRadius: 3,
    marginBottom: 5,
  },
  promoTagText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
  promoTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  promoSub: { color: '#E0E0E0', fontSize: 12 },
  knowMoreBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 15,
    marginTop: 5,
    alignSelf: 'flex-start',
  },
  knowMoreText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  promoIconRight: { opacity: 0.8 },

  lockCard: {
    backgroundColor: '#4E342E',
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 2,
  },
  lockHeader: { padding: 20, alignItems: 'center' },
  lockAmount: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  lockDesc: { color: '#fff', fontSize: 13, marginBottom: 8 },
  lockDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 4,
    borderRadius: 4,
  },
  lockDate: { color: '#ccc', fontSize: 11 },
  goOnlineBtn: {
    backgroundColor: '#2ECC71',
    paddingVertical: 12,
    alignItems: 'center',
  },
  goOnlineText: { color: '#000', fontSize: 16, fontWeight: 'bold' },

  orangeBanner: {
    backgroundColor: '#E65100',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  orangeTitle: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  orangeTag: {
    backgroundColor: '#F1C40F',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginVertical: 8,
  },
  orangeTagText: { fontSize: 11, fontWeight: 'bold', color: '#000' },
  bookGigsSmallBtn: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  bookGigsSmallText: { color: '#E65100', fontWeight: 'bold', fontSize: 11 },
  giftBox: { alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  peakBadge: {
    backgroundColor: '#8E24AA',
    padding: 4,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 5,
  },
  peakText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  sectionCard: {
    marginTop: 15,
    backgroundColor: '#fff',
    marginHorizontal: 15,
    borderRadius: 12,
    padding: 15,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#777',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  gigText: { color: '#555', fontSize: 14, marginLeft: 32 },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  statItem: { width: '45%', marginBottom: 15 },
  statLabel: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  statSubLabel: { fontSize: 13, color: '#757575', marginTop: 2 },

  // --- RE-ADDED VIDEO CARD STYLES ---
  videoCard: {
    backgroundColor: '#3949AB',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 12,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  winterTag: {
    backgroundColor: '#039BE5',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    borderRadius: 4,
    marginBottom: 10,
  },
  winterTagText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  videoTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  videoBtn: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  videoBtnText: { color: '#3949AB', fontWeight: 'bold', fontSize: 12 },
  videoThumbnail: {
    width: 100,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // REFER BANNER (Card Style) - INCREASED HEIGHT
  referBannerCard: {
    width: width - 30, // 15px margin on each side
    paddingHorizontal: 15,
    paddingVertical: 15,
    height: 250, // Fixed Height to make it taller
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  liveTag: {
    backgroundColor: '#FBC02D',
    alignSelf: 'flex-start',
    paddingHorizontal: 5,
    borderRadius: 2,
    marginBottom: 5,
  },
  liveText: { fontSize: 10, fontWeight: 'bold', color: '#000' },
  referTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  referSub: { color: '#fff', marginBottom: 10 },
  referBtn: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  referBtnText: { fontWeight: 'bold' },
  spinWheel: { alignItems: 'center', justifyContent: 'center', marginLeft: 20 },
  spinTag: {
    backgroundColor: '#E65100',
    paddingHorizontal: 5,
    borderRadius: 4,
    marginTop: -10,
  },
  spinTagText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    elevation: 20,
    zIndex: 30,
  },
  navItem: { alignItems: 'center', justifyContent: 'center' },
  navLabel: { fontSize: 10, color: '#555', marginTop: 3 },
  navHighlight: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navHighlightText: { fontWeight: 'bold', fontSize: 14, lineHeight: 16 },
});

// Clean Map Style
const mapStyle = [
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
];

export default App;
