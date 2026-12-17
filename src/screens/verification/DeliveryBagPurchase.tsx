
import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppNavigation } from '../../types/type';
import { COLORS } from '../../themes/theme';

const DeliveryBagPurchase = ({ navigation }: AppNavigation) => {
  const insets = useSafeAreaInsets();

  const handleContinue = () => {
    navigation.navigate('CitySelection');
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      <SafeAreaView style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Icon
              name="arrow-left"
              size={24}
              color={COLORS.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Delivery Equipment
          </Text>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <View style={styles.imageContainer}>
            <View style={styles.iconCircle}>
              <Icon
                name="shopping"
                size={80}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                Optional
              </Text>
            </View>
          </View>

          <Text style={styles.title}>
            Get Your Delivery Bag
          </Text>

          <Text style={styles.description}>
            An insulated delivery bag helps keep items fresh
            and provides a professional delivery experience.
            You can purchase your bag later. It is not required
            to complete registration right now.
          </Text>

          {/* Benefits */}
          <View style={styles.benefitCard}>
            <View style={styles.benefitItem}>
              <Icon
                name="thermometer"
                size={24}
                color={COLORS.primary}
              />

              <View style={styles.benefitTexts}>
                <Text style={styles.benefitTitle}>
                  Temperature Control
                </Text>

                <Text style={styles.benefitSub}>
                  Keep food fresh for longer
                </Text>
              </View>
            </View>

            <View style={styles.benefitItem}>
              <Icon
                name="shield-check"
                size={24}
                color={COLORS.primary}
              />

              <View style={styles.benefitTexts}>
                <Text style={styles.benefitTitle}>
                  Water Proof
                </Text>

                <Text style={styles.benefitSub}>
                  Protection from rain and dust
                </Text>
              </View>
            </View>

            <View style={styles.benefitItem}>
              <Icon
                name="star"
                size={24}
                color={COLORS.primary}
              />

              <View style={styles.benefitTexts}>
                <Text style={styles.benefitTitle}>
                  Professional Look
                </Text>

                <Text style={styles.benefitSub}>
                  Build customer trust with professional delivery
                </Text>
              </View>
            </View>
          </View>

          {/* Optional Purchase Notice */}
          <View style={styles.noticeContainer}>
            <Icon
              name="information-outline"
              size={20}
              color={COLORS.primary}
            />

            <Text style={styles.noticeText}>
              Purchasing a delivery bag is optional during
              registration. You can continue without making
              any payment and purchase it later.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View
          style={[
            styles.footer,
            { paddingBottom: insets.bottom + 20 },
          ]}
        >
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>
              Kit Price
            </Text>

            <Text style={styles.priceValue}>
              ₹499
            </Text>

            <Text style={styles.priceNote}>
              Optional · Pay later
            </Text>
          </View>

          <TouchableOpacity
            style={styles.purchaseButton}
            onPress={handleContinue}
            activeOpacity={0.8}
          >
            <Text style={styles.purchaseButtonText}>
              Continue Without Purchase
            </Text>

            <Icon
              name="arrow-right"
              size={20}
              color="#FFF"
              style={{ marginLeft: 8 }}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default DeliveryBagPurchase;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginLeft: 12,
  },

  mainContent: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 40,
  },

  imageContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },

  iconCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#F3E8F9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  badge: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#16A34A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },

  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },

  benefitCard: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    borderRadius: 24,
    padding: 24,
    gap: 20,
  },

  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  benefitTexts: {
    marginLeft: 16,
    flex: 1,
  },

  benefitTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },

  benefitSub: {
    fontSize: 13,
    color: '#6B7280',
  },

  noticeContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F3E8F9',
    padding: 12,
    borderRadius: 12,
    marginTop: 18,
    gap: 8,
  },

  noticeText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: '#5B21B6',
  },

  footer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  priceContainer: {
    flex: 1,
  },

  priceLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
  },

  priceValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.primary,
  },

  priceNote: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },

  purchaseButton: {
    backgroundColor: COLORS.primary,
    flex: 2,
    height: 56,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  purchaseButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
