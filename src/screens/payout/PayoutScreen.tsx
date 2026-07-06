import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  TextInput,
  Modal,
  RefreshControl,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../themes/theme';
import { RootStackParamList } from '../../types/type';
import { useWalletTransactions } from '../../api/hooks/useWallet';
import { useBankAccounts } from '../../api/hooks/useBank';
import {
  useDeliveryPayouts,
  useRequestDeliveryPayout,
  useCancelDeliveryPayout,
} from '../../api/hooks/usePayout';
import { parseToDecimal } from '../../utils/utils';

const { width: screenWidth } = Dimensions.get('window');
const MIN_PAYOUT_AMOUNT = 500;

const PayoutScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // Modal State for payout request
  const [modalVisible, setModalVisible] = useState(false);
  const [amount, setAmount] = useState('');
  const [selectedBankId, setSelectedBankId] = useState<string>('');

  // Fetch Wallet transactions (to get balance)
  const { data: walletData, isLoading: walletLoading, refetch: refetchWallet } =
    useWalletTransactions(1, 1);

  // Fetch Payout history
  const {
    data: payoutData,
    isLoading: payoutsLoading,
    refetch: refetchPayouts,
    isFetching: payoutsFetching,
  } = useDeliveryPayouts(1, 100);

  // Fetch Bank Accounts
  const { data: bankData, isLoading: banksLoading, refetch: refetchBanks } =
    useBankAccounts();

  const bankAccounts = bankData?.data || [];

  // Mutations
  const requestPayoutMutation = useRequestDeliveryPayout();
  const cancelPayoutMutation = useCancelDeliveryPayout();

  // Wallet balance
  const balance = useMemo(() => {
    return parseToDecimal(walletData?.totalBalance);
  }, [walletData]);

  // Filters APPROVED bank accounts
  const approvedBanks = useMemo(() => {
    return bankAccounts.filter((bank) => bank.status === 'APPROVED');
  }, [bankAccounts]);

  const onRefresh = useCallback(() => {
    refetchWallet();
    refetchPayouts();
    refetchBanks();
  }, [refetchWallet, refetchPayouts, refetchBanks]);

  // Open payout request modal & auto-select bank if available
  const handleOpenRequestModal = () => {
    if (approvedBanks.length === 0) {
      Alert.alert(
        'Bank Account Required',
        'You do not have an APPROVED bank account. Please add a bank account and wait for its approval to request payouts.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Add Bank', onPress: () => navigation.navigate('BankDetails') },
        ]
      );
      return;
    }
    // Auto-select first approved bank
    setSelectedBankId(approvedBanks[0].id);
    setAmount('');
    setModalVisible(true);
  };

  const handleRequestPayout = () => {
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount < MIN_PAYOUT_AMOUNT) {
      Alert.alert('Invalid Amount', `Minimum payout amount is ₹${MIN_PAYOUT_AMOUNT}.`);
      return;
    }

    if (parsedAmount > balance) {
      Alert.alert('Insufficient Balance', 'Payout amount cannot exceed available balance.');
      return;
    }

    if (!selectedBankId) {
      Alert.alert('Select Bank Account', 'Please choose a bank account.');
      return;
    }

    requestPayoutMutation.mutate(
      {
        amount: parsedAmount,
        bankAccountId: selectedBankId,
      },
      {
        onSuccess: () => {
          setModalVisible(false);
          onRefresh();
        },
      }
    );
  };

  const handleCancelPayout = (payoutId: string | number) => {
    Alert.alert(
      'Cancel Payout Request',
      'Are you sure you want to cancel this pending payout request? The amount will be refunded to your wallet.',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          onPress: () => {
            cancelPayoutMutation.mutate(payoutId, {
              onSuccess: () => {
                onRefresh();
              },
            });
          },
        },
      ]
    );
  };

  const renderPayoutItem = ({ item }: { item: any }) => {
    const isPending = item.status === 'PENDING';
    const statusColors: Record<string, string> = {
      PENDING: '#FFF3E0',
      SUCCESS: '#E8F5E9',
      APPROVED: '#E8F5E9',
      REJECTED: '#FFEBEE',
      FAILED: '#FFEBEE',
      REFUNDED: '#ECEFF1',
    };
    const statusTextColors: Record<string, string> = {
      PENDING: '#EF6C00',
      SUCCESS: '#2E7D32',
      APPROVED: '#2E7D32',
      REJECTED: '#C62828',
      FAILED: '#C62828',
      REFUNDED: '#37474F',
    };

    const statusColor = statusColors[item.status] || '#F5F5F5';
    const textColor = statusTextColors[item.status] || '#757575';

    return (
      <View style={styles.payoutCard}>
        <View style={styles.cardHeader}>
          <View style={styles.bankInfo}>
            <MaterialCommunityIcons name="bank" size={20} color={COLORS.primary} />
            <Text style={styles.bankName}>{item.bankAccount?.bankName || 'Bank Account'}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
            <Text style={[styles.statusText, { color: textColor }]}>{item.status}</Text>
          </View>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Amount</Text>
            <Text style={styles.infoValue}>₹ {parseToDecimal(item.amount).toFixed(2)}</Text>
          </View>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Date</Text>
            <Text style={styles.infoValue}>
              {new Date(item.createdAt).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </Text>
          </View>
        </View>

        {(item.rejectReason || item.failureReason || item.reference) ? (
          <View style={styles.remarksContainer}>
            <Text style={styles.remarksLabel}>
              {item.status === 'REJECTED' ? 'Reason for Rejection:' : item.status === 'SUCCESS' ? 'Transaction Ref:' : 'Remarks:'}
            </Text>
            <Text style={styles.remarksText}>
              {item.rejectReason || item.failureReason || item.reference}
            </Text>
          </View>
        ) : null}

        {isPending && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => handleCancelPayout(item.id)}
            disabled={cancelPayoutMutation.isPending}
          >
            {cancelPayoutMutation.isPending ? (
              <ActivityIndicator size="small" color="#E53935" />
            ) : (
              <Text style={styles.cancelButtonText}>Cancel Payout Request</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const payoutList = payoutData?.payouts || [];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payouts</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Balance Insight Card */}
      <View style={styles.balanceCard}>
        <View style={styles.balanceInfo}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceValue}>₹ {balance.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.requestButton} onPress={handleOpenRequestModal}>
          <Text style={styles.requestButtonText}>Request Payout</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Payout History</Text>

      {payoutsLoading && payoutList.length === 0 ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loaderText}>Loading payouts...</Text>
        </View>
      ) : (
        <FlatList
          data={payoutList}
          renderItem={renderPayoutItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={payoutsFetching}
              onRefresh={onRefresh}
              colors={[COLORS.primary]}
              tintColor={COLORS.primary}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <MaterialCommunityIcons
                name="cash-multiple"
                size={64}
                color={COLORS.muted}
              />
              <Text style={styles.emptyTitle}>No Payouts Yet</Text>
              <Text style={styles.emptySubtitle}>
                Your payout history will appear here once you request a withdrawal.
              </Text>
            </View>
          }
        />
      )}

      {/* Request Payout Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Request Payout</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <MaterialIcons name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.modalForm}>
              <View style={styles.modalBalanceContainer}>
                <Text style={styles.modalBalanceLabel}>Available Balance</Text>
                <Text style={styles.modalBalanceValue}>₹ {balance.toFixed(2)}</Text>
              </View>

              <Text style={styles.inputLabel}>Enter Amount (₹)</Text>
              <TextInput
                style={styles.textInput}
                placeholder={`Minimum ₹${MIN_PAYOUT_AMOUNT}`}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                placeholderTextColor={COLORS.muted}
              />

              <Text style={styles.inputLabel}>Select Bank Account</Text>
              {approvedBanks.map((bank) => (
                <TouchableOpacity
                  key={bank.id}
                  style={[
                    styles.bankOption,
                    selectedBankId === bank.id && styles.selectedBankOption,
                  ]}
                  onPress={() => setSelectedBankId(bank.id)}
                >
                  <MaterialIcons
                    name={selectedBankId === bank.id ? 'radio-button-checked' : 'radio-button-unchecked'}
                    size={20}
                    color={selectedBankId === bank.id ? COLORS.primary : COLORS.muted}
                  />
                  <View style={styles.bankOptionDetails}>
                    <Text style={styles.bankNameText}>{bank.bankName}</Text>
                    <Text style={styles.accountNumberText}>
                      {bank.accountHolder} - **** {bank.accountNumber.slice(-4)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}

              <TouchableOpacity
                style={[
                  styles.submitButton,
                  requestPayoutMutation.isPending && styles.disabledSubmitButton,
                ]}
                onPress={handleRequestPayout}
                disabled={requestPayoutMutation.isPending}
              >
                {requestPayoutMutation.isPending ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.submitButtonText}>Submit Request</Text>
                )}
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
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
  balanceCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  balanceInfo: {
    flex: 1,
  },
  balanceLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginBottom: 4,
  },
  balanceValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  requestButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  requestButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loaderText: {
    marginTop: 12,
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  payoutCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  bankInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bankName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.muted,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: '#FFCDD2',
    backgroundColor: '#FFEBEE',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    color: '#D32F2F',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: screenWidth * 1.5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  modalForm: {
    padding: 24,
  },
  modalBalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  modalBalanceLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  modalBalanceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 20,
    backgroundColor: '#fafafa',
  },
  bankOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 16,
    marginBottom: 12,
    gap: 12,
  },
  selectedBankOption: {
    borderColor: COLORS.primary,
    backgroundColor: `${COLORS.primary}10`,
  },
  bankOptionDetails: {
    flex: 1,
  },
  bankNameText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  accountNumberText: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 40,
  },
  disabledSubmitButton: {
    backgroundColor: COLORS.muted,
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  remarksContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  remarksLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.muted,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  remarksText: {
    fontSize: 13,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
});

export default PayoutScreen;
