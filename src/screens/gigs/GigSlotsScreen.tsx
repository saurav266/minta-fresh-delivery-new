import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { format } from 'date-fns';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS } from '../../themes/theme';
import { useGigs } from '../../hooks/useGigs';
import { RootStackParamList, GigSlot } from '../../types/type';
import { SafeAreaView } from 'react-native-safe-area-context';

type GigSlotsRouteProp = RouteProp<RootStackParamList, 'GigSlots'>;

const GigSlotsScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<GigSlotsRouteProp>();
  const { gigId, date } = route.params;

  const [selectedAreaId, setSelectedAreaId] = useState<string | undefined>(undefined);

  const { getAvailableGigs, bookGigs, cancelGig } = useGigs(selectedAreaId);
  const { data: availableGigsResponse, isLoading } = getAvailableGigs;

  const availableGigs = availableGigsResponse?.gigs || [];
  const selectedArea = availableGigsResponse?.selectedArea;
  const availableAreas = availableGigsResponse?.availableAreas || [];

  const [selectedSlotIds, setSelectedSlotIds] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Open' | 'Booked'>('All');

  const gig = useMemo(() => {
    return availableGigs.find(g => g.id === gigId);
  }, [availableGigs, gigId]);

  const filteredSlots = useMemo(() => {
    if (!gig) return [];
    if (activeFilter === 'All') return gig.slots;
    if (activeFilter === 'Open') return gig.slots.filter(s => !s.isBookedByMe && !s.isFull);
    if (activeFilter === 'Booked') return gig.slots.filter(s => s.isBookedByMe);
    return gig.slots;
  }, [gig, activeFilter]);

  const toggleSlot = (slotId: string) => {
    if (selectedSlotIds.includes(slotId)) {
      setSelectedSlotIds(selectedSlotIds.filter(id => id !== slotId));
    } else {
      setSelectedSlotIds([...selectedSlotIds, slotId]);
    }
  };

  const handleBook = () => {
    if (selectedSlotIds.length === 0) {
      Alert.alert('Selection Required', 'Please select at least one gig slot.');
      return;
    }

    bookGigs.mutate(
      { slotIds: selectedSlotIds, areaId: selectedArea?.id },
      {
        onSuccess: () => {
          Alert.alert('Success', `Gigs booked successfully in ${selectedArea?.name || 'your area'}!`);
          setSelectedSlotIds([]);
          navigation.goBack();
        },
        onError: (err: any) => {
          Alert.alert('Booking Notice', err?.response?.data?.message || 'Failed to book gig slots');
        }
      }
    );
  };

  const handleCancelBooking = (slotId: string) => {
    Alert.alert(
      'Cancel Gig',
      'Are you sure you want to cancel this gig booking?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            cancelGig.mutate(slotId, {
              onSuccess: () => {
                // Success
              },
              onError: (err: any) => Alert.alert('Error', err?.response?.data?.message || 'Failed to cancel gig')
            });
          }
        }
      ]
    );
  };

  const categorizeSlots = (slots: GigSlot[]) => {
    const categories: { [key: string]: GigSlot[] } = {
      'Breakfast Gigs': [],
      'Lunch Gigs': [],
      'Snack Gigs': [],
      'Dinner Gigs': [],
      'Night Gigs': []
    };

    slots.forEach(slot => {
      const hour = new Date(slot.startTime).getHours();
      if (hour >= 6 && hour < 11) categories['Breakfast Gigs'].push(slot);
      else if (hour >= 11 && hour < 15) categories['Lunch Gigs'].push(slot);
      else if (hour >= 15 && hour < 18) categories['Snack Gigs'].push(slot);
      else if (hour >= 18 && hour < 23) categories['Dinner Gigs'].push(slot);
      else categories['Night Gigs'].push(slot);
    });

    return categories;
  };

  const categorizedData = categorizeSlots(filteredSlots);

  const renderSlot = (slot: GigSlot) => {
    const isSelected = selectedSlotIds.includes(slot.id);
    const isBooked = slot.isBookedByMe;
    const isBookedInOtherArea = Boolean(gig?.isBookedInOtherArea && !isBooked);
    const isFull = slot.isFull && !isBooked;
    const isPassed = new Date(slot.startTime) < new Date();
    const isDisabled = (isFull || isPassed || isBookedInOtherArea) && !isBooked;

    return (
      <TouchableOpacity
        key={slot.id}
        style={[
          styles.slotCard,
          isBooked && styles.bookedSlotCard,
          (isPassed || isBookedInOtherArea) && !isBooked && { opacity: 0.5 }
        ]}
        disabled={isDisabled}
        onPress={() => isBooked ? handleCancelBooking(slot.id) : toggleSlot(slot.id)}
      >
        <View style={styles.slotInfo}>
          <Text style={styles.slotTime}>
            {format(new Date(slot.startTime), 'hh:mm a')} - {format(new Date(slot.endTime), 'hh:mm a')}
          </Text>
          <Text style={styles.slotRate}>₹{slot.hourlyRate} per hour</Text>
          
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 }}>
            <Text style={[styles.capacityText, isFull ? { color: '#EF4444' } : { color: '#059669' }]}>
              {isFull
                ? `Full in ${selectedArea?.name || 'area'}`
                : `${slot.availableSlots}/${slot.areaCapacity} seats open in ${selectedArea?.name || 'area'}`}
            </Text>
          </View>

          {isBooked && <Text style={styles.bookedText}>Booked</Text>}
          {isBookedInOtherArea && (
            <Text style={styles.otherAreaText}>Booked in {gig?.otherAreaName}</Text>
          )}
          {isPassed && !isBooked && <Text style={styles.passedText}>Time Passed</Text>}
        </View>

        {!isBooked && !isFull && !isPassed && !isBookedInOtherArea && (
          <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
            {isSelected && <MaterialIcons name="check" size={16} color="#fff" />}
          </View>
        )}
        {isBooked && (
          <MaterialIcons name="check-circle" size={24} color="#10B981" />
        )}
        {isBookedInOtherArea && (
          <MaterialIcons name="lock" size={20} color={COLORS.muted} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gigs, {format(new Date(date), 'dd MMM')}</Text>
      </View>

      {/* Other Area Booking Warning Banner */}
      {gig?.isBookedInOtherArea && gig?.otherAreaName && (
        <View style={styles.otherAreaBanner}>
          <MaterialIcons name="info-outline" size={20} color="#D97706" />
          <Text style={styles.otherAreaBannerText}>
            You have booked a gig slot for this date in <Text style={{ fontWeight: '700' }}>{gig.otherAreaName}</Text>. You cannot book slots in another area on the same date.
          </Text>
        </View>
      )}

      {/* Filters */}
      <View style={styles.filters}>
        {(['All', 'Open', 'Booked'] as const).map(filter => (
          <TouchableOpacity
            key={filter}
            style={[styles.filterChip, activeFilter === filter && styles.filterChipActive]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text style={[styles.filterText, activeFilter === filter && styles.filterTextActive]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 50 }} />
        ) : (
          Object.keys(categorizedData).map(category => {
            const slots = categorizedData[category];
            if (slots.length === 0) return null;

            return (
              <View key={category} style={styles.categorySection}>
                <View style={styles.categoryHeader}>
                  <View>
                    <Text style={styles.categoryTitle}>{category}</Text>
                    <Text style={styles.categorySub}>{slots.length} Gigs</Text>
                  </View>
                  <View style={styles.categoryIcon}>
                    <MaterialIcons
                      name={category.includes('Breakfast') ? 'wb-sunny' : 'wb-cloudy'}
                      size={24}
                      color="#F59E0B"
                    />
                  </View>
                </View>

                {slots.map(renderSlot)}
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Bottom Bar */}
      {selectedSlotIds.length > 0 && (
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.continueButton} onPress={handleBook} disabled={bookGigs.isPending}>
            {bookGigs.isPending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.continueText}>Continue</Text>
            )}
          </TouchableOpacity>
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
  otherAreaBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#F59E0B',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
    gap: 8,
  },
  otherAreaBannerText: {
    flex: 1,
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 16,
    color: COLORS.textPrimary,
  },
  filters: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  filterChipActive: {
    backgroundColor: COLORS.textPrimary,
    borderColor: COLORS.textPrimary,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterTextActive: {
    color: '#fff',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  categorySection: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  categorySub: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  slotCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  bookedSlotCard: {
    backgroundColor: '#f9fafb',
  },
  slotInfo: {
    flex: 1,
  },
  slotTime: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  slotRate: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.muted,
    marginTop: 4,
  },
  fullText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  bookedText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  otherAreaText: {
    color: '#D97706',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  passedText: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  continueButton: {
    backgroundColor: '#374151',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  capacityText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
});

export default GigSlotsScreen;
