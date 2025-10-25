import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types/type';
import { COLORS } from '../../themes/theme';
import { updateDeliveryPartner } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';

type VehicleType = 'BIKE' | 'CAR' | 'EV' | 'CYCLE';

const VehicleSelection = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null);
  const [loading, setLoading] = useState(false);
  const { deliveryId } = useAuth();

  const vehicleOptions: { type: VehicleType; title: string; icon: string }[] = [
    { type: 'BIKE', title: 'Bike', icon: 'motorbike' },
    { type: 'CAR', title: 'Car', icon: 'car' },
    { type: 'EV', title: 'Electric Vehicle', icon: 'car-electric' },
    { type: 'CYCLE', title: 'Cycle', icon: 'bicycle' },
  ];

  const handleSelectVehicle = (type: VehicleType) => {
    setSelectedVehicle(type);
  };

  const handleNext = async () => {
    if (!selectedVehicle) return;
    setLoading(true);
    try {
      await updateDeliveryPartner(deliveryId || '2', {
        vehicleType: selectedVehicle,
        status: 'ADDRESS_NOT_FILLED',
      });
      navigation.reset({index: 0, routes: [{name: 'AddAddress'}]});
    } catch (error) {
      console.error('❌ Error in handleNext:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🚗 Choose Your Vehicle</Text>
        <Text style={styles.headerSubtitle}>Select the vehicle you'll use for deliveries</Text>
      </View>

      {/* Grid Options */}
      <View style={styles.gridContainer}>
        {vehicleOptions.map(option => {
          const isSelected = selectedVehicle === option.type;
          return (
            <TouchableOpacity
              key={option.type}
              style={[styles.card, isSelected && styles.cardSelected]}
              onPress={() => handleSelectVehicle(option.type)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconContainer, isSelected && styles.iconContainerSelected]}>
                <Icon
                  name={option.icon}
                  size={36}
                  color={isSelected ? COLORS.primary : COLORS.primary}
                />
              </View>
              <Text style={[styles.cardTitle, isSelected && styles.cardTitleSelected]}>
                {option.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Next Button */}
      <TouchableOpacity
        style={[
          styles.nextButton,
          (!selectedVehicle || loading) && styles.buttonDisabled,
        ]}
        onPress={handleNext}
        disabled={!selectedVehicle || loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.white} size="small" />
        ) : (
          <Text style={styles.nextText}>Next →</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default VehicleSelection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'space-between',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  card: {
    backgroundColor: COLORS.secondary,
    width: '48%',
    borderRadius: 16,
    paddingVertical: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  cardSelected: {
    backgroundColor: COLORS.primary,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainerSelected: {
    backgroundColor: COLORS.white,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  cardTitleSelected: {
    color: COLORS.white,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  nextText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  buttonDisabled: {
    backgroundColor: COLORS.muted,
  },
});
