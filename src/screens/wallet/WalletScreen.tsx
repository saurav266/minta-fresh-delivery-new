import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { useWalletTransactions } from '../../api/hooks/useWallet';
import { parseToDecimal } from '../../utils/utils';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../../themes/theme';
import { RootStackParamList } from '../../types/type';

const { width } = Dimensions.get('window');

const WalletScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showCashLimitModal, setShowCashLimitModal] = React.useState(false);
  const { data: walletData } = useWalletTransactions(1, 1);
  const balance = parseToDecimal(walletData?.totalBalance);

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Finance</Text>
        <TouchableOpacity style={styles.helpButton}>
            <MaterialIcons name="help-outline" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Main Earnings Insight Card */}
        <TouchableOpacity 
          style={styles.earningsInsightCard}
          onPress={() => navigation.navigate('Earnings')}
          activeOpacity={0.9}
        >
          <View style={styles.insightHeader}>
            <View style={styles.insightLabelContainer}>
                <Text style={styles.insightLabel}>Wallet Balance</Text>
                {/* <Text style={styles.insightPeriod}>9 Mar - 15 Mar</Text> */}
            </View>
            <View style={styles.insightIconContainer}>
                <MaterialCommunityIcons name="trending-up" size={24} color="#fff" />
            </View>
          </View>
          <Text style={styles.mainAmount}>₹{balance.toFixed(2)}</Text>
          <View style={styles.viewDetailsRow}>
            <Text style={styles.viewDetailsText}>View full breakdown</Text>
            <MaterialIcons name="chevron-right" size={20} color="rgba(255,255,255,0.7)" />
          </View>
        </TouchableOpacity>

        {/* Pocket Management Card */}
        {/* <View style={styles.managementCard}>
            <Text style={styles.sectionHeader}>Pocket Balance</Text>
            
            <TouchableOpacity 
                style={styles.balanceRow}
                onPress={() => navigation.navigate('PocketBalance')}
            >
                <View style={styles.balanceMain}>
                    <Text style={styles.balanceLabel}>Withdrawable</Text>
                    <Text style={[styles.balanceValue, { color: '#FF5252' }]}>-₹15</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color={COLORS.muted} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity 
                style={styles.balanceRow}
                onPress={() => setShowCashLimitModal(true)}
            >
                <View style={styles.balanceMain}>
                    <Text style={styles.balanceLabel}>Cash Collection Limit</Text>
                    <Text style={styles.balanceValue}>₹735</Text>
                </View>
                <MaterialIcons name="info-outline" size={22} color={COLORS.primary} />
            </TouchableOpacity>

            <View style={styles.actionButtonsRow}>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: COLORS.primary }]}>
                    <Text style={styles.actionBtnText}>Deposit Cash</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: COLORS.secondary }]}>
                    <Text style={[styles.actionBtnText, { color: COLORS.primary }]}>Withdraw</Text>
                </TouchableOpacity>
            </View>
        </View> */}

        {/* Secondary Services Area */}
        <View style={styles.servicesGrid}>
            <TouchableOpacity 
                style={styles.serviceItem}
                onPress={() => navigation.navigate('JoiningFees')}
            >
                <View style={[styles.serviceIconWrap, { backgroundColor: '#E3F2FD' }]}>
                    <MaterialCommunityIcons name="shield-check-outline" size={24} color="#1E88E5" />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.serviceTitle}>Joining Fees</Text>
                    <Text style={styles.serviceStatus}>₹1,750 Pending</Text>
                </View>
                <MaterialIcons name="chevron-right" size={20} color={COLORS.muted} />
            </TouchableOpacity>

            {/* <TouchableOpacity 
                style={styles.serviceItem}
                onPress={() => navigation.navigate('CustomerTips')}
            >
                <View style={[styles.serviceIconWrap, { backgroundColor: '#F1F8E9' }]}>
                    <MaterialCommunityIcons name="hand-heart-outline" size={24} color="#43A047" />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.serviceTitle}>Customer Tips</Text>
                    <Text style={styles.serviceStatus}>₹0 in balance</Text>
                </View>
                <MaterialIcons name="chevron-right" size={20} color={COLORS.muted} />
            </TouchableOpacity> */}

            <TouchableOpacity style={styles.serviceItem} onPress={() => navigation.navigate('Payout')}>
                <View style={[styles.serviceIconWrap, { backgroundColor: '#FFF3E0' }]}>
                    <MaterialCommunityIcons name="bank-outline" size={24} color="#FB8C00" />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.serviceTitle}>Payout</Text>
                    <Text style={styles.serviceStatus}>Withdraw Earnings</Text>
                </View>
                <MaterialIcons name="chevron-right" size={20} color={COLORS.muted} />
            </TouchableOpacity>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Cash Limit Modal */}
      <Modal
        visible={showCashLimitModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCashLimitModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setShowCashLimitModal(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeaderRow}>
                <Text style={styles.modalTitle}>Limit Insights</Text>
                <TouchableOpacity onPress={() => setShowCashLimitModal(false)} style={styles.modalClose}>
                    <MaterialIcons name="close" size={20} color={COLORS.textPrimary} />
                </TouchableOpacity>
            </View>

            <View style={styles.modalStatsGrid}>
                <View style={styles.modalStatCard}>
                    <Text style={styles.mStatLabel}>Total Limit</Text>
                    <Text style={styles.mStatValue}>₹750</Text>
                </View>
                <View style={styles.modalStatCard}>
                    <Text style={styles.mStatLabel}>Available</Text>
                    <Text style={[styles.mStatValue, { color: COLORS.primary }]}>₹735</Text>
                </View>
            </View>

            <View style={styles.limitBreakdown}>
                <View style={styles.breakdownRow}>
                    <Text style={styles.bLabel}>Cash in Hand</Text>
                    <Text style={styles.bValue}>₹0</Text>
                </View>
                <View style={styles.breakdownRow}>
                    <Text style={styles.bLabel}>Pocket Withdrawals</Text>
                    <Text style={styles.bValue}>₹0</Text>
                </View>
                <View style={styles.breakdownRow}>
                    <Text style={styles.bLabel}>Settlement Adjustment</Text>
                    <Text style={[styles.bValue, { color: '#FF5252' }]}>-₹15</Text>
                </View>
            </View>

            <View style={styles.infoNote}>
                <MaterialIcons name="info-outline" size={16} color={COLORS.muted} />
                <Text style={styles.infoNoteText}>Your limit resets every Monday based on your activity performance.</Text>
            </View>

            <TouchableOpacity 
                style={styles.doneBtn}
                onPress={() => setShowCashLimitModal(false)}
            >
                <Text style={styles.doneBtnText}>Understood</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  helpButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  
  // Earnings insight card
  earningsInsightCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 25,
    marginBottom: 25,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  insightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  insightLabelContainer: {
    flex: 1,
  },
  insightLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '600',
  },
  insightPeriod: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 2,
  },
  insightIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
  },
  viewDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 15,
  },
  viewDetailsText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },

  // Management Card
  managementCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 20,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  balanceMain: {
    flex: 1,
  },
  balanceLabel: {
    fontSize: 13,
    color: COLORS.muted,
    fontWeight: '600',
  },
  balanceValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#f5f5f5',
    marginVertical: 15,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // Services Area
  servicesGrid: {
    gap: 12,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  serviceIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  serviceTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  serviceStatus: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    paddingBottom: 40,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#eee',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  modalClose: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalStatsGrid: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 25,
  },
  modalStatCard: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#eee',
  },
  mStatLabel: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '600',
  },
  mStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  limitBreakdown: {
    backgroundColor: COLORS.background,
    borderRadius: 20,
    padding: 15,
    gap: 15,
    marginBottom: 20,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  bValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  infoNote: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 5,
    marginBottom: 25,
  },
  infoNoteText: {
    fontSize: 12,
    color: COLORS.muted,
    flex: 1,
    lineHeight: 18,
  },
  doneBtn: {
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  doneBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default WalletScreen;
