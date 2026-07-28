import React, { useMemo, useState } from 'react';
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
  const [selectedAreaId, setSelectedAreaId] = useState<string | undefined>(undefined);

  const { getAvailableGigs, getMyGigs } = useGigs(selectedAreaId);
  const { data: availableGigsResponse, isLoading: loadingAvailable, refetch: refetchAvailable } = getAvailableGigs;
  const { data: myBookings, isLoading: loadingMy, refetch: refetchMy } = getMyGigs;

  const availableGigs = availableGigsResponse?.gigs || [];
  const selectedArea = availableGigsResponse?.selectedArea;
  const availableAreas = availableGigsResponse?.availableAreas || [];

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
    const gigForDate = availableGigs.find((g) => isSameDay(new Date(g.date), date));

    // Find user's bookings for this date
    const bookingsForDate = myBookings?.filter((b) => isSameDay(new Date(b.gig.date), date));

    const isBooked = bookingsForDate && bookingsForDate.length > 0;
    const bookedAreaName = gigForDate?.otherAreaName || bookingsForDate?.[0]?.area?.name;
    const isBookedInOtherArea = Boolean(gigForDate?.isBookedInOtherArea || (isBooked && selectedArea && bookingsForDate[0].area?.name && bookingsForDate[0].area?.name !== selectedArea.name));
    const isAvailable = !!gigForDate;
    const isLocked = !isAvailable && !isBooked;

    let cardBg = '#f3f4f6';
    let statusColor = COLORS.muted;
    let statusTitle = 'Booking locked';
    let statusSub = 'No gigs available for this date';
    let tag: { icon: string; text: string; bg: string; color: string } | null = null;

    if (isBooked) {
      cardBg = '#3B82F6'; // Blue
      statusTitle = `${bookingsForDate.length} Gig${bookingsForDate.length > 1 ? 's' : ''} booked`;
      statusSub = `Area: ${bookingsForDate[0].area?.name || 'Assigned Area'} • Rate: ₹${bookingsForDate[0].slot.hourlyRate}/hr`;
      statusColor = COLORS.white;

      if (isBookedInOtherArea && bookedAreaName) {
        tag = { icon: 'place', text: `Booked in ${bookedAreaName}`, bg: '#FEF3C7', color: '#D97706' };
      }
    } else if (isAvailable) {
      if (isBookedInOtherArea && bookedAreaName) {
        cardBg = '#F59E0B'; // Amber
        statusTitle = `Booked in ${bookedAreaName}`;
        statusSub = `You have booked a gig slot for this date in ${bookedAreaName}`;
        statusColor = COLORS.white;
        tag = { icon: 'place', text: `Locked to ${bookedAreaName}`, bg: '#FEF3C7', color: '#D97706' };
      } else {
        cardBg = '#10B981'; // Green
        statusTitle = 'Booking open';
        statusSub = `Book gigs for ${selectedArea?.name || 'your area'}`;
        statusColor = COLORS.white;
        tag = { icon: 'trending-up', text: 'Higher earnings', bg: '#ede9fe', color: '#8b5cf6' };
      }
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
            <View style={[styles.tagContainer, { backgroundColor: tag.bg }]}>
              <MaterialIcons name={tag.icon as any} size={14} color={tag.color} />
              <Text style={[styles.tagText, { color: tag.color }]}>{tag.text}</Text>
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
        <Text style={styles.monthHeader}>{format(new Date(), 'MMMM').toUpperCase()} GIGS</Text>
      </View>

      {/* Area Selector Banner */}
      <View style={styles.areaBanner}>
        <View style={styles.areaBannerInfo}>
          <MaterialIcons name="location-on" size={18} color={COLORS.primary} />
          <Text style={styles.areaBannerText}>
            Area: <Text style={{ fontWeight: '700', color: COLORS.textPrimary }}>{selectedArea?.name || 'Selected Area'}</Text>
            {selectedArea?.city ? ` (${selectedArea.city})` : ''}
          </Text>
        </View>
        <Text style={styles.capacityBadge}>
          Max {selectedArea?.maxDeliveryPartners ?? 10} riders/slot
        </Text>
      </View>

      {/* Area Switcher Chips */}
      {availableAreas.length > 1 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.areaChipScroll} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {availableAreas.map((areaItem) => {
            const isSelected = (selectedAreaId ? selectedAreaId === areaItem.id : selectedArea?.id === areaItem.id);
            return (
              <TouchableOpacity
                key={areaItem.id}
                style={[styles.areaChip, isSelected && styles.areaChipSelected]}
                onPress={() => setSelectedAreaId(areaItem.id)}
              >
                <MaterialIcons name="place" size={14} color={isSelected ? '#fff' : COLORS.textSecondary} />
                <Text style={[styles.areaChipText, isSelected && styles.areaChipTextSelected]}>
                  {areaItem.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
        }
      >
        {upcomingDates.map(renderDateCard)}
      </ScrollView>

      {isLoading && !availableGigsResponse && (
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
  areaBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  areaBannerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  areaBannerText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  capacityBadge: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  areaChipScroll: {
    maxHeight: 44,
    paddingVertical: 6,
    backgroundColor: '#FAFAFA',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  areaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
    gap: 4,
  },
  areaChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  areaChipText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  areaChipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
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
