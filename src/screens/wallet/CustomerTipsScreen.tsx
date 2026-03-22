import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../themes/theme';

const { width } = Dimensions.get('window');

const CustomerTipsScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tips & Gratitude</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Floating Locked Warning */}
        <View style={styles.premiumWarning}>
            <View style={[styles.warningIcon, { backgroundColor: '#FFF3E0' }]}>
                <MaterialCommunityIcons name="shield-alert-outline" size={24} color="#FB8C00" />
            </View>
            <View style={{ flex: 1 }}>
                <Text style={styles.warningTitle}>Identity Verification Required</Text>
                <Text style={styles.warningSub}>Update your bank details to enable tip withdrawals.</Text>
            </View>
        </View>

        {/* Tip Balance Header Card */}
        <View style={styles.tipHeroCard}>
          <View style={styles.heroLeft}>
             <Text style={styles.heroLabel}>Total Tips Balance</Text>
             <Text style={styles.heroValue}>₹0</Text>
             <View style={styles.miniBadge}>
                <Text style={styles.miniBadgeText}>Earned this week</Text>
             </View>
          </View>
          <View style={styles.heroRight}>
              <View style={styles.trustBadge}>
                 <MaterialCommunityIcons name="certificate-outline" size={32} color={COLORS.primary} />
                 <Text style={styles.trustTitle}>100% TIP</Text>
                 <Text style={styles.trustSub}>TRANSFER</Text>
              </View>
          </View>
        </View>

        <TouchableOpacity style={styles.lockWithdrawBtn} disabled>
          <Text style={styles.lockWithdrawTxt}>Withdraw Tips</Text>
        </TouchableOpacity>

        {/* Secondary Details Section */}
        <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Transaction Logs</Text>
            <Text style={styles.sectionDate}>Current Cycle</Text>
        </View>

        <View style={styles.detailsListCard}>
          <View style={styles.detailRow}>
             <Text style={styles.dLabel}>Customer Contributions</Text>
             <Text style={styles.dValue}>₹0</Text>
          </View>
          <View style={styles.rowDivider} />

          <View style={styles.detailRow}>
             <Text style={styles.dLabel}>Tips Withdrawn</Text>
             <Text style={styles.dValue}>₹0</Text>
          </View>
          <View style={styles.rowDivider} />

          <View style={styles.detailRow}>
             <Text style={styles.dLabelHeavy}>Available for Transfer</Text>
             <Text style={styles.dValueHeavy}>₹0</Text>
          </View>
        </View>

        {/* Guarantee Info Card - Premium Look */}
        <View style={styles.premiumGuarantee}>
           <View style={styles.guaranteeHeader}>
              <View style={styles.iconCircle}>
                  <MaterialIcons name="security" size={20} color={COLORS.primary} />
              </View>
              <Text style={styles.guaranteeTitle}>OUR PROMISE TO YOU</Text>
           </View>
           
           <View style={styles.guaranteeList}>
               <View style={styles.guaranteeItem}>
                  <MaterialIcons name="done-all" size={18} color={COLORS.primary} />
                  <Text style={styles.guaranteeText}>Tips are never used for company deductions or settling cash in hand.</Text>
               </View>
               <View style={styles.guaranteeItem}>
                  <MaterialIcons name="done-all" size={18} color={COLORS.primary} />
                  <Text style={styles.guaranteeText}>Every rupee tipped by customers goes directly to your pocket balance.</Text>
               </View>
               <View style={styles.guaranteeItem}>
                  <MaterialIcons name="done-all" size={18} color={COLORS.primary} />
                  <Text style={styles.guaranteeText}>Automatic bank transfer if tips remain in wallet for more than 7 days.</Text>
               </View>
           </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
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
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  scrollContent: {
    padding: 20,
  },
  
  // Premium Warning
  premiumWarning: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
    marginBottom: 25,
    alignItems: 'center',
    gap: 15,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  warningIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  warningTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  warningSub: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
    lineHeight: 16,
  },

  // Hero Card
  tipHeroCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.03,
    shadowRadius: 20,
    elevation: 2,
  },
  heroLeft: {
     flex: 1,
  },
  heroLabel: {
     fontSize: 14,
     color: COLORS.muted,
     fontWeight: '600',
  },
  heroValue: {
     fontSize: 42,
     fontWeight: 'bold',
     color: COLORS.textPrimary,
     marginVertical: 10,
  },
  miniBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  miniBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  heroRight: {
     alignItems: 'center',
  },
  trustBadge: {
     width: 90,
     height: 90,
     borderRadius: 45,
     backgroundColor: COLORS.background,
     justifyContent: 'center',
     alignItems: 'center',
     borderWidth: 1.5,
     borderColor: '#eee',
  },
  trustTitle: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.primary,
    marginTop: 2,
  },
  trustSub: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.muted,
    letterSpacing: 1,
  },

  // Withdraw Button
  lockWithdrawBtn: {
     height: 58,
     backgroundColor: '#EEE',
     borderRadius: 18,
     justifyContent: 'center',
     alignItems: 'center',
     marginBottom: 35,
  },
  lockWithdrawTxt: {
     color: '#AAA',
     fontSize: 16,
     fontWeight: 'bold',
  },

  // Cycle Details
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  sectionDate: {
    fontSize: 13,
    color: COLORS.muted,
    fontWeight: '600',
  },
  detailsListCard: {
     backgroundColor: '#fff',
     borderRadius: 24,
     padding: 20,
     borderWidth: 1,
     borderColor: '#f0f0f0',
     marginBottom: 30,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#f5f5f5',
  },
  dLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  dValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  dLabelHeavy: {
    fontSize: 15,
    color: COLORS.textPrimary,
    fontWeight: 'bold',
  },
  dValueHeavy: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },

  // Guarantee Box
  premiumGuarantee: {
     backgroundColor: '#fff',
     borderRadius: 24,
     padding: 25,
     borderWidth: 1,
     borderColor: '#f0f0f0',
  },
  guaranteeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 20,
  },
  iconCircle: {
     width: 38,
     height: 38,
     borderRadius: 12,
     backgroundColor: COLORS.secondary,
     justifyContent: 'center',
     alignItems: 'center',
  },
  guaranteeTitle: {
     fontSize: 13,
     fontWeight: '800',
     color: COLORS.textPrimary,
     letterSpacing: 0.5,
  },
  guaranteeList: {
     gap: 15,
  },
  guaranteeItem: {
     flexDirection: 'row',
     gap: 15,
  },
  guaranteeText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
    flex: 1,
    lineHeight: 18,
  },
});

export default CustomerTipsScreen;
