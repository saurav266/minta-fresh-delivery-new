import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { format, isSameDay, startOfToday, addDays } from 'date-fns';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS } from '../../themes/theme';
import { useGigs } from '../../hooks/useGigs';
import { RootStackParamList, Gig } from '../../types/type';
import { SafeAreaView } from 'react-native-safe-area-context';

const GigDatesScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { getAvailableGigs, getMyGigs } = useGigs();
  const { data: availableGigs, isLoading: loadingAvailable, refetch: refetchAvailable } = getAvailableGigs;
  const { data: myBookings, isLoading: loadingMy, refetch: refetchMy } = getMyGigs;

  const onRefresh = () => {
    refetchAvailable();
    refetchMy();
  };

  const isLoading = loadingAvailable || loadingMy;

  // Generate next 7 days
  const upcomingDates = useMemo(() => {
    const today = startOfToday();
    return Array.from({ length: 7 }).map((_, i) => addDays(today, i));
  }, []);

  const renderDateCard = (date: Date) => {
    // Find if there's an available gig for this date
    const gigForDate = availableGigs?.find((g) => isSameDay(new Date(g.date), date));
    
    // Find user's bookings for this date
    const bookingsForDate = myBookings?.filter((b) => isSameDay(new Date(b.gig.date), date));
    
    const isBooked = bookingsForDate && bookingsForDate.length > 0;
    const isAvailable = !!gigForDate;
    const isLocked = !isAvailable && !isBooked;

    let cardBg = '#f3f4f6';
    let statusColor = COLORS.muted;
    let statusTitle = 'Booking locked';
    let statusSub = 'No gigs available for this date';
    let tag = null;

    if (isBooked) {
      cardBg = '#3B82F6'; // Blue
      statusTitle = `${bookingsForDate.length} Gig${bookingsForDate.length > 1 ? 's' : ''} booked - ${bookingsForDate.length} hour${bookingsForDate.length > 1 ? 's' : ''}`;
      // Calculate estimated payout
      const totalPayout = bookingsForDate.reduce((acc, b) => {
          // If hourlyRate is a range like "100 to 200", we just show it or take the min/max
          // For now let's just show the raw string if it's the same or "Multiple rates"
          return acc; 
      }, 0);
      statusSub = `Estimated Payout - ₹${bookingsForDate[0].slot.hourlyRate}`; 
      statusColor = COLORS.white;
    } else if (isAvailable) {
      cardBg = '#10B981'; // Green
      statusTitle = 'Booking open';
      statusSub = 'Book gigs for the selected date';
      statusColor = COLORS.white;
      tag = 'Higher earnings';
    }

    return (
      <TouchableOpacity
        key={date.toISOString()}
        style={[styles.dateCard, { borderColor: isLocked ? '#e5e7eb' : 'transparent' }]}
        disabled={isLocked}
        onPress={() => gigForDate && navigation.navigate('GigSlots', { gigId: gigForDate.id, date: gigForDate.date.toString() })}
      >
        <View style={[styles.dateInfo, { backgroundColor: isLocked ? '#d1d5db' : cardBg }]}>
          <Text style={[styles.dateDay, { color: statusColor }]}>{format(date, 'dd')}</Text>
          <Text style={[styles.dateMonth, { color: statusColor }]}>{format(date, 'EEE')}</Text>
        </View>

        <View style={styles.contentContainer}>
          {tag && (
            <View style={styles.tagContainer}>
              <MaterialIcons name="trending-up" size={14} color="#8b5cf6" />
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          )}
          <Text style={[styles.statusTitle, { color: isLocked ? COLORS.textSecondary : COLORS.textPrimary }]}>{statusTitle}</Text>
          <View style={styles.subContainer}>
            {isLocked ? (
                 <MaterialIcons name="lock" size={16} color={COLORS.muted} />
            ) : (
                <MaterialIcons name={isBooked ? "star" : "star-outline"} size={16} color={isBooked ? COLORS.white : COLORS.muted} />
            )}
            <Text style={[styles.statusSub, { color: isLocked ? COLORS.muted : COLORS.textSecondary }]}>{statusSub}</Text>
          </View>
        </View>

        {isLocked && (
            <View style={styles.lockIcon}>
                 <MaterialIcons name="lock" size={20} color={COLORS.muted} />
            </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.monthHeader}>{format(new Date(), 'MMMM').toUpperCase()}</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
        }
      >
        {upcomingDates.map(renderDateCard)}
      </ScrollView>

      {isLoading && !availableGigs && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    alignItems: 'center',
  },
  monthHeader: {
      fontSize: 14,
      fontWeight: '700',
      color: COLORS.muted,
      letterSpacing: 2,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  dateCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f3f4f6',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  dateInfo: {
    width: 60,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDay: {
    fontSize: 22,
    fontWeight: '800',
  },
  dateMonth: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  contentContainer: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  tagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ede9fe',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8b5cf6',
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  statusSub: {
    fontSize: 13,
    fontWeight: '500',
  },
  lockIcon: {
      padding: 12,
      justifyContent: 'center',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GigDatesScreen;
