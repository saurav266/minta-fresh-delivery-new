import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RootStackParamList } from '../../types/type';
import { COLORS } from '../../themes/theme';
import { updateDeliveryPartner } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';

const CitySelection = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [city] = useState('Ranchi');
  const [loading, setLoading] = useState(false);
  const { deliveryId } = useAuth();

  const handleNext = async () => {
    try {
      setLoading(true);
      const response = await updateDeliveryPartner(deliveryId || '2', {
        city,
        status: 'PERSONAL_DETAILS_NOT_FILLED',
      });

      console.log(response.data)

      if (response.success) {
        navigation.reset({ index: 0, routes: [{ name: 'PersonalDetails' }]});
      } else {
        Alert.alert('Update Failed', response.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('❌ Error in handleNext:', error);
      Alert.alert('Error', 'Failed to update city. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      {/* Header */}
      <View style={styles.gradientHeader}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>📍 Select Your City</Text>
          <Text style={styles.headerSubtitle}>
            Choose where you'll operate your deliveries
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* City Card */}
        <View style={styles.card}>
          <View style={styles.cardInner}>
            <View style={styles.titleContainer}>
              <View style={styles.cityIconContainer}>
                <Icon name="map-marker" size={32} color={COLORS.primary} />
              </View>
              <Text style={styles.cardTitle}>Ranchi</Text>
              <Text style={styles.cardSubtitle}>
                We're currently expanding our services only in Ranchi. Your
                deliveries will be handled within this vibrant city!
              </Text>

              <View style={styles.inputSection}>
                <View style={styles.inputWrapper}>
                  <Icon
                    name="map-marker-radius"
                    size={20}
                    color={COLORS.muted}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    value={city}
                    editable={false}
                    placeholder="City Name"
                    placeholderTextColor={COLORS.muted}
                  />
                </View>
              </View>
            </View>

            <View style={styles.confirmationContainer}>
              <Icon name="check-circle-outline" size={20} color={COLORS.accent} />
              <Text style={styles.confirmationText}>
                City is pre-selected for optimal service coverage
              </Text>
            </View>
          </View>
        </View>

        {/* Next Button */}
        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={handleNext}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color={COLORS.white} size="small" />
          ) : (
            <Text style={styles.buttonText}>Next →</Text>
          )}
        </TouchableOpacity>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  gradientHeader: {
    backgroundColor: COLORS.primary,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 4,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 18,
    color: '#f9eae9',
    textAlign: 'center',
    opacity: 0.95,
    lineHeight: 20,
    paddingHorizontal: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },
  card: {
    borderRadius: 28,
    backgroundColor: COLORS.white,
    marginBottom: 24,
    width: '100%',
    alignItems: 'center',
  },
  cardInner: {
    padding: 24,
    alignItems: 'center',
    width: '100%',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  cityIconContainer: {
    backgroundColor: COLORS.accent + '20',
    borderRadius: 20,
    padding: 12,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  inputSection: {
    width: '100%',
    marginBottom: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.muted,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    backgroundColor: 'transparent',
  },
  confirmationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    marginTop: 12,
    width: '100%',
  },
  confirmationText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomSpacer: {
    height: 40,
  },
});

export default CitySelection;
