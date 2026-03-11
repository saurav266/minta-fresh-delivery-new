import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../../themes/theme';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/type';

const WalletScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showCashLimitModal, setShowCashLimitModal] = React.useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Earnings Card */}
        <TouchableOpacity 
          style={styles.earningsCard}
          onPress={() => navigation.navigate('Earnings')}
          activeOpacity={0.8}
        >
          <View style={styles.earningsHeader}>
            <Text style={styles.earningsTitle}>Earnings: 9 Mar - 15 Mar</Text>
            <MaterialIcons name="arrow-forward" size={18} color={COLORS.white} />
          </View>
          <Text style={styles.earningsAmount}>₹0</Text>
        </TouchableOpacity>

        {/* Pocket Section Divider */}
        <View style={styles.sectionDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>POCKET</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Pocket Card */}
        <View style={styles.pocketCard}>
          <TouchableOpacity 
            style={styles.listItem}
            onPress={() => navigation.navigate('PocketBalance')}
          >
            <Text style={styles.listItemLabel}>Pocket balance</Text>
            <View style={styles.listItemRight}>
              <Text style={styles.listItemValueNegative}>-₹15</Text>
              <MaterialIcons name="chevron-right" size={20} color={COLORS.muted} />
            </View>
          </TouchableOpacity>

          <View style={styles.horizontalLine} />

          <TouchableOpacity 
            style={styles.listItem}
            onPress={() => setShowCashLimitModal(true)}
          >
            <Text style={styles.listItemLabel}>Available cash limit</Text>
            <View style={styles.listItemRight}>
              <Text style={styles.listItemValue}>₹735</Text>
              <MaterialIcons name="chevron-right" size={20} color={COLORS.muted} />
            </View>
          </TouchableOpacity>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.depositButton}>
              <Text style={styles.depositButtonText}>Deposit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.withdrawButton}>
              <Text style={styles.withdrawButtonText}>Withdraw</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Pending Fees Item */}
        <TouchableOpacity 
          style={styles.standaloneItem}
          onPress={() => navigation.navigate('JoiningFees')}
        >
          <MaterialIcons name="account-balance-wallet" size={24} color={COLORS.textPrimary} style={styles.itemIcon} />
          <View style={styles.itemContent}>
            <View style={styles.ongoingBadge}>
              <Text style={styles.ongoingText}>Ongoing</Text>
            </View>
            <Text style={styles.itemLabel}>Pending joining fees</Text>
          </View>
          <View style={styles.listItemRight}>
            <Text style={styles.listItemValue}>₹1750</Text>
            <MaterialIcons name="chevron-right" size={20} color={COLORS.muted} />
          </View>
        </TouchableOpacity>

        {/* Customer Tips Item */}
        <TouchableOpacity 
          style={styles.standaloneItem}
          onPress={() => navigation.navigate('CustomerTips')}
        >
          <MaterialIcons name="payments" size={24} color={COLORS.textPrimary} style={styles.itemIcon} />
          <View style={styles.itemContent}>
            <Text style={styles.itemLabel}>Customer tips balance</Text>
          </View>
          <View style={styles.listItemRight}>
            <Text style={styles.listItemValue}>₹0</Text>
            <MaterialIcons name="chevron-right" size={20} color={COLORS.muted} />
          </View>
        </TouchableOpacity>

        {/* More Services Divider */}
        <View style={styles.sectionDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>MORE SERVICES</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Payout Item */}
        <TouchableOpacity style={styles.standaloneItem}>
          <MaterialIcons name="account-balance" size={24} color={COLORS.textPrimary} style={styles.itemIcon} />
          <View style={styles.itemContent}>
            <Text style={styles.itemLabel}>Payout</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={COLORS.muted} />
        </TouchableOpacity>

      </ScrollView>

      {/* Cash Limit Modal */}
      <Modal
        visible={showCashLimitModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCashLimitModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setShowCashLimitModal(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Available cash limit</Text>
              <TouchableOpacity onPress={() => setShowCashLimitModal(false)}>
                <MaterialIcons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={styles.modalItem}>
                <View style={styles.modalItemTitleRow}>
                  <Text style={styles.modalItemLabel}>Total cash limit</Text>
                  <Text style={styles.modalItemValue}>₹750</Text>
                </View>
                <Text style={styles.modalItemSubtext}>Resets every Monday and increases with earnings</Text>
              </View>

              <View style={styles.modalLine} />

              <View style={styles.modalItem}>
                <View style={styles.modalItemTitleRow}>
                   <Text style={styles.modalItemLabel}>Cash in hand</Text>
                   <Text style={styles.modalItemValue}>₹0</Text>
                </View>
              </View>

              <View style={styles.modalLine} />

              <View style={styles.modalItem}>
                <View style={styles.modalItemTitleRow}>
                   <Text style={styles.modalItemLabel}>Deductions</Text>
                   <Text style={styles.modalItemValue}>₹0</Text>
                </View>
              </View>

              <View style={styles.modalLine} />

              <View style={styles.modalItem}>
                <View style={styles.modalItemTitleRow}>
                   <Text style={styles.modalItemLabel}>Pocket withdrawals</Text>
                   <Text style={styles.modalItemValue}>₹0</Text>
                </View>
              </View>

              <View style={styles.modalLine} />

              <View style={styles.modalItem}>
                <View style={styles.modalItemTitleRow}>
                   <Text style={styles.modalItemLabel}>Settlement adjustment</Text>
                   <Text style={styles.modalItemValueNegative}>-₹15</Text>
                </View>
              </View>

              <View style={styles.modalLine} />

              <View style={styles.modalItem}>
                <View style={styles.modalItemTitleRow}>
                   <Text style={styles.modalItemLabelBold}>Available cash limit</Text>
                   <Text style={styles.modalItemValueBold}>₹735</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.okayButton}
                onPress={() => setShowCashLimitModal(false)}
              >
                <Text style={styles.okayButtonText}>Okay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    padding: 16,
  },
  earningsCard: {
    backgroundColor: '#1C1C1E', 
    borderRadius: 12,
    paddingVertical: 36,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  earningsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  earningsTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '500',
    marginRight: 4,
  },
  earningsAmount: {
    color: COLORS.white,
    fontSize: 42,
    fontWeight: '700',
  },
  sectionDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E5EA',
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 11,
    fontWeight: '700',
    color: '#8E8E93',
    letterSpacing: 0.5,
  },
  pocketCard: {
    backgroundColor: '#F2F2F7', // Slightly gray background for light mode depth
    borderRadius: 12,
    padding: 4,
    marginBottom: 12,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  listItemLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  listItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItemValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C1C1E',
    marginRight: 4,
  },
  listItemValueNegative: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C1C1E', // In the image it's -15, not necessarily red, but highlighted. I'll stick to black as in image.
    marginRight: 4,
  },
  horizontalLine: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginHorizontal: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 12,
    gap: 12,
  },
  depositButton: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3A3A3C',
  },
  depositButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  withdrawButton: {
    flex: 1,
    backgroundColor: '#C7C7CC',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  withdrawButtonText: {
    color: '#8E8E93',
    fontSize: 16,
    fontWeight: '700',
  },
  standaloneItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  itemIcon: {
    marginRight: 16,
  },
  itemContent: {
    flex: 1,
  },
  itemLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  ongoingBadge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  ongoingText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#1C1C1E', // Matching the image's dark theme for the modal body content style if desired, or white for light mode. User said light mode only but image shows dark. Following light mode on dark backdrop.
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: '60%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#3A3A3C',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
  },
  modalBody: {
    padding: 20,
  },
  modalItem: {
    paddingVertical: 16,
  },
  modalItemTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalItemLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
  modalItemLabelBold: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  modalItemValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
  modalItemValueNegative: {
    fontSize: 15,
    fontWeight: '700',
    color: '#E06D44',
  },
  modalItemValueBold: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  modalItemSubtext: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
    maxWidth: '80%',
  },
  modalLine: {
    height: 1,
    backgroundColor: '#3A3A3C',
  },
  okayButton: {
    backgroundColor: '#FFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 40,
  },
  okayButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '700',
  },
});



export default WalletScreen;
