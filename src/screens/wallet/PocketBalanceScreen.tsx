import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../themes/theme';

const PocketBalanceScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pocket balance</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Warning Banner */}
        <View style={styles.warningBanner}>
          <MaterialIcons name="error" size={24} color="#000" />
          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>Withdraw currently disabled</Text>
            <Text style={styles.warningSubText}>Withdrawable amount is ₹0</Text>
          </View>
        </View>

        {/* Withdraw Section */}
        <View style={styles.withdrawSection}>
          <Text style={styles.withdrawLabel}>Withdraw amount</Text>
          <Text style={styles.withdrawAmount}>₹0</Text>
          <TouchableOpacity style={styles.withdrawButton} disabled>
             <Text style={styles.withdrawButtonText}>Withdraw</Text>
          </TouchableOpacity>
        </View>

        {/* Pocket Details Divider */}
        <View style={styles.sectionDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>POCKET DETAILS • 9 MAR - 15 MAR</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Details List */}
        <View style={styles.detailsList}>
          <View style={styles.detailItem}>
             <Text style={styles.detailLabel}>Earnings</Text>
             <Text style={styles.detailValueNegative}>-₹15</Text>
          </View>
          <View style={styles.horizontalLine} />
          
          <View style={styles.detailItem}>
             <Text style={styles.detailLabel}>Amount withdrawn</Text>
             <Text style={styles.detailValue}>₹0</Text>
          </View>
          <View style={styles.horizontalLine} />

          <View style={styles.detailItem}>
             <Text style={styles.detailLabel}>Cash collected</Text>
             <Text style={styles.detailValue}>₹0</Text>
          </View>
          <View style={styles.horizontalLine} />

          <View style={styles.detailItem}>
             <Text style={styles.detailLabel}>Deductions</Text>
             <Text style={styles.detailValue}>₹0</Text>
          </View>
          <View style={styles.horizontalLine} />

          <View style={styles.detailItem}>
             <Text style={styles.detailLabel}>Pocket balance</Text>
             <Text style={styles.detailValueNegative}>-₹15</Text>
          </View>
          <View style={styles.horizontalLine} />

          <View style={[styles.detailItem, { alignItems: 'flex-start' }]}>
             <View>
                <Text style={styles.detailLabel}>Min. balance required</Text>
                <Text style={styles.detailSubText}>Resets every Monday and increases with earnings</Text>
             </View>
             <Text style={styles.detailValue}>₹300</Text>
          </View>
          <View style={styles.horizontalLine} />

          <View style={styles.detailItem}>
             <Text style={styles.detailLabelBold}>Withdrawable amount</Text>
             <Text style={styles.detailValueBold}>₹0</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  warningBanner: {
    flexDirection: 'row',
    backgroundColor: '#FFCC00',
    padding: 16,
    alignItems: 'center',
    gap: 12,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
  warningSubText: {
    fontSize: 13,
    color: '#000',
    marginTop: 2,
  },
  withdrawSection: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
  },
  withdrawLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  withdrawAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: '#000',
    marginBottom: 24,
  },
  withdrawButton: {
    backgroundColor: '#666',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  withdrawButtonText: {
    color: '#AAA',
    fontSize: 18,
    fontWeight: '700',
  },
  sectionDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginVertical: 24,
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
    color: '#000',
    letterSpacing: 0.5,
  },
  detailsList: {
    paddingHorizontal: 16,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  horizontalLine: {
    height: 1,
    backgroundColor: '#F2F2F7',
  },
  detailLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666',
  },
  detailLabelBold: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
  detailSubText: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
    maxWidth: '80%',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  detailValueNegative: {
    fontSize: 15,
    fontWeight: '700',
    color: '#E06D44', // Orange-ish as in image
  },
  detailValueBold: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
});

export default PocketBalanceScreen;
