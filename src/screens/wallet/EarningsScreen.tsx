import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../themes/theme';
import { useWalletTransactions } from '../../api/hooks/useWallet';
import { format } from 'date-fns';
import { parseToDecimal } from '../../utils/utils';

const EarningsScreen = () => {
  const navigation = useNavigation();
  const { data: walletData, isLoading } = useWalletTransactions(1, 50);

  const balance = parseToDecimal(walletData?.totalBalance);
  const transactions = walletData?.transactions || [];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Premium Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Earnings & Wallet</Text>
        <View style={{ width: 40 }} />
      </View>

      {isLoading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Amount Card */}
          <View style={styles.periodSummaryCard}>
            <Text style={styles.balanceLabel}>Wallet Balance</Text>
            <Text style={styles.totalAmount}>₹{balance.toFixed(2)}</Text>
          </View>

          {/* Transactions Header */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Transactions History</Text>
          </View>

          {/* Transactions List */}
          {transactions.length === 0 ? (
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="wallet-outline" size={48} color={COLORS.muted} />
              <Text style={styles.emptyText}>No transactions recorded yet</Text>
            </View>
          ) : (
            <View style={styles.transactionList}>
              {transactions.map((tx) => {
                const isCredit = tx.type === 'CREDIT';
                const dateStr = tx.createdAt ? format(new Date(tx.createdAt), 'dd MMM yyyy, hh:mm a') : '';
                return (
                  <View key={tx.id} style={styles.transactionCard}>
                    <View style={styles.txLeft}>
                      <View style={[styles.txIcon, { backgroundColor: isCredit ? '#E8F5E9' : '#FFEBEE' }]}>
                        <MaterialCommunityIcons 
                          name={isCredit ? 'arrow-bottom-left' : 'arrow-top-right'} 
                          size={20} 
                          color={isCredit ? '#2E7D32' : '#C62828'} 
                        />
                      </View>
                      <View style={styles.txDetails}>
                        <Text style={styles.txLabel}>{tx.description || (isCredit ? 'Refund/Credit' : 'Payout/Debit')}</Text>
                        <Text style={styles.txDate}>{dateStr}</Text>
                      </View>
                    </View>
                    <View style={styles.txRight}>
                      <Text style={[styles.txValue, { color: isCredit ? '#2E7D32' : '#C62828' }]}>
                        {isCredit ? '+' : '-'}₹{parseToDecimal(tx.amount).toFixed(2)}
                      </Text>
                      <Text style={[styles.txStatus, { color: tx.status === 'SUCCESS' ? '#4CAF50' : '#FF9800' }]}>
                        {tx.status}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </ScrollView>
      )}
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
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: 20,
  },
  periodSummaryCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 25,
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  balanceLabel: {
    fontSize: 14,
    color: COLORS.muted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 42,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    backgroundColor: '#fff',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 10,
    fontWeight: '500',
  },
  transactionList: {
    gap: 12,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  txLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  txDetails: {
    marginLeft: 12,
    flex: 1,
  },
  txLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  txDate: {
    fontSize: 11,
    color: COLORS.muted,
  },
  txRight: {
    alignItems: 'flex-end',
  },
  txValue: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  txStatus: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
    textTransform: 'uppercase',
  },
});

export default EarningsScreen;
