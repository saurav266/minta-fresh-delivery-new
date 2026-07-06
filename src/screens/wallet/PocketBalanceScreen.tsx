import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/type';
import React from 'react';
import { useWalletTransactions } from '../../api/hooks/useWallet';
import { parseToDecimal } from '../../utils/utils';
import {
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../../themes/theme';

const { width } = Dimensions.get('window');

const PocketBalanceScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: walletData } = useWalletTransactions(1, 1);
  const balance = parseToDecimal(walletData?.totalBalance);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Premium Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pocket Management</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Modern Floating Warning */}
        <View style={styles.floatingWarning}>
          <View style={styles.warningIconBubble}>
            <MaterialIcons name="lock-outline" size={20} color="#FF9800" />
          </View>
          <View style={styles.warningTextGroup}>
            <Text style={styles.warningMain}>Withdrawal is Currently Locked</Text>
            <Text style={styles.warningDesc}>Withdrawable amount must be ₹300+</Text>
          </View>
        </View>

        {/* Highlight Card for Withdrawals */}
        <View style={styles.withdrawalActionCard}>
           <Text style={styles.actionLabel}>Available for Transfer</Text>
           <Text style={styles.totalBalanceText}>₹{balance.toFixed(2)}</Text>
           <View style={styles.dotDivider} />
           <TouchableOpacity 
              style={[styles.mainWithdrawBtn, { backgroundColor: '#fff' }]} 
              onPress={() => navigation.navigate('Payout' as any)}
           >
              <Text style={[styles.withdrawBtnTxt, { color: COLORS.primary }]}>Transfer to Bank</Text>
           </TouchableOpacity>
        </View>

        {/* Detailed Breakdown Section */}
        <View style={styles.breakdownHeader}>
          <Text style={styles.breakdownTitle}>Statement Details</Text>
          <Text style={styles.breakdownPeriod}>9 Mar - 15 Mar</Text>
        </View>

        <View style={styles.detailsContainer}>
           <View style={styles.detailRow}>
              <View style={styles.labelCol}>
                 <Text style={styles.dLabel}>Earnings for Period</Text>
              </View>
              <Text style={[styles.dValue, { color: '#FF5252' }]}>-₹15</Text>
           </View>

           <View style={styles.rowDivider} />

           <View style={styles.detailRow}>
              <View style={styles.labelCol}>
                 <Text style={styles.dLabel}>Previously Withdrawn</Text>
              </View>
              <Text style={styles.dValue}>₹0</Text>
           </View>

           <View style={styles.rowDivider} />

           <View style={styles.detailRow}>
              <View style={styles.labelCol}>
                 <Text style={styles.dLabel}>Collections (Cash)</Text>
              </View>
              <Text style={styles.dValue}>₹0</Text>
           </View>

           <View style={styles.rowDivider} />

           <View style={styles.detailRow}>
              <View style={styles.labelCol}>
                 <Text style={styles.dLabel}>Deductions & Adjustments</Text>
              </View>
              <Text style={styles.dValue}>₹0</Text>
           </View>

           <View style={styles.rowDivider} />

           <View style={styles.detailRow}>
              <View style={styles.labelCol}>
                 <Text style={styles.dLabel}>Weekly Pocket Balance</Text>
              </View>
              <Text style={[styles.dValue, { color: '#FF5252' }]}>-₹15</Text>
           </View>

           <View style={styles.rowDivider} />

           <View style={styles.detailRow}>
              <View style={styles.labelCol}>
                 <Text style={styles.dLabelHeavy}>Minimum Balance Req.</Text>
                 <Text style={styles.labelSub}>This amount is held to manage your fuel & maintenance limit</Text>
              </View>
              <Text style={styles.dValueHeavy}>₹300</Text>
           </View>
        </View>

        {/* Summary Footer */}
        <View style={styles.summaryFooter}>
            <View style={styles.finalTotalRow}>
                <Text style={styles.finalLabel}>Final Withdrawable Amount</Text>
                <Text style={styles.finalValue}>₹0</Text>
            </View>
        </View>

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
  
  // Floating Warning
  floatingWarning: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 20,
    marginBottom: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  warningIconBubble: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF3E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  warningTextGroup: {
    flex: 1,
  },
  warningMain: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  warningDesc: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },

  // Withdrawal Card
  withdrawalActionCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  actionLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    marginBottom: 10,
  },
  totalBalanceText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  dotDivider: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    marginVertical: 25,
  },
  mainWithdrawBtn: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    width: '100%',
    height: 54,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  withdrawBtnTxt: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Breakdown Section
  breakdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  breakdownTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  breakdownPeriod: {
    fontSize: 13,
    color: COLORS.muted,
    fontWeight: '600',
  },
  detailsContainer: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  labelCol: {
    flex: 1,
  },
  dLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  dLabelHeavy: {
    fontSize: 15,
    color: COLORS.textPrimary,
    fontWeight: 'bold',
  },
  labelSub: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 4,
    lineHeight: 16,
    paddingRight: 10,
  },
  dValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  dValueHeavy: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#f5f5f5',
  },

  // Footer
  summaryFooter: {
    marginTop: 25,
    paddingBottom: 40,
  },
  finalTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.secondary,
    padding: 20,
    borderRadius: 18,
    alignItems: 'center',
  },
  finalLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  finalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});

export default PocketBalanceScreen;
