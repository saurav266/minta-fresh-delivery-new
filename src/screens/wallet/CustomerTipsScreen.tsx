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

const CustomerTipsScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Customer tips</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Warning Banner */}
        <View style={styles.warningBanner}>
          <MaterialIcons name="error" size={24} color="#000" />
          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>Withdraw currently disabled</Text>
            <Text style={styles.warningSubText}>Your bank account details are incorrect, please update...</Text>
          </View>
        </View>

        {/* Balance Section */}
        <View style={styles.balanceSection}>
          <View style={styles.balanceLeft}>
             <Text style={styles.balanceLabel}>Customer tips balance</Text>
             <Text style={styles.balanceValue}>₹0</Text>
          </View>
          <View style={styles.stampContainer}>
             <View style={styles.stamp}>
                <MaterialIcons name="verified" size={16} color={COLORS.primary} />
                <Text style={styles.stampText}>100% TIP</Text>
                <Text style={styles.stampSub}>TRANSFER</Text>
             </View>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity style={styles.withdrawButton} disabled>
          <Text style={styles.withdrawButtonText}>Withdraw</Text>
        </TouchableOpacity>

        {/* Details Section */}
        <View style={styles.sectionDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>TIPS DETAILS • 9 MAR - 15 MAR</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.detailsList}>
          <View style={styles.detailItem}>
             <Text style={styles.detailLabel}>Tips</Text>
             <Text style={styles.detailValue}>₹0</Text>
          </View>
          <View style={styles.horizontalLine} />

          <View style={styles.detailItem}>
             <Text style={styles.detailLabel}>Tips withdrawn</Text>
             <Text style={styles.detailValue}>₹0</Text>
          </View>
          <View style={styles.horizontalLine} />

          <View style={styles.detailItem}>
             <Text style={styles.detailLabel}>Withdrawable amount</Text>
             <Text style={styles.detailValue}>₹0</Text>
          </View>
        </View>

        {/* Guarantee Info Card */}
        <View style={styles.guaranteeCard}>
           <View style={styles.guaranteeHeader}>
              <View style={styles.miniStamp}>
                 <MaterialIcons name="check" size={12} color={COLORS.muted} />
              </View>
              <Text style={styles.guaranteeTitle}>100% TIP TRANSFER GUARANTEE</Text>
           </View>
           <View style={styles.cardDashedLine} />
           <View style={styles.bulletItem}>
              <View style={styles.bullet} />
              <Text style={styles.bulletText}>Tips are never used to settle your deductions</Text>
           </View>
           <View style={styles.bulletItem}>
              <View style={styles.bullet} />
              <Text style={styles.bulletText}>Tips are transferred to your bank account weekly, if not withdrawn</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    gap: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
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
  balanceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginTop: 20,
  },
  balanceLeft: {
    flex: 1,
  },
  balanceLabel: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  balanceValue: {
    color: COLORS.textPrimary,
    fontSize: 32,
    fontWeight: '800',
    marginTop: 8,
  },
  stampContainer: {
     alignItems: 'center',
     justifyContent: 'center',
  },
  stamp: {
     width: 80,
     height: 80,
     borderRadius: 40,
     borderWidth: 1.5,
     borderColor: '#EEEEEE',
     justifyContent: 'center',
     alignItems: 'center',
     backgroundColor: COLORS.white,
     elevation: 2,
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 1 },
     shadowOpacity: 0.1,
     shadowRadius: 2,
  },
  stampText: {
     color: COLORS.textPrimary,
     fontSize: 10,
     fontWeight: '900',
  },
  stampSub: {
     color: COLORS.textPrimary,
     fontSize: 10,
     fontWeight: '900',
  },
  withdrawButton: {
    backgroundColor: '#E5E5EA',
    marginHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 40,
  },
  withdrawButtonText: {
    color: COLORS.muted,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 24,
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
    color: COLORS.muted,
    letterSpacing: 0.5,
  },
  detailsList: {
    paddingHorizontal: 16,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  horizontalLine: {
    height: 1,
    backgroundColor: '#F2F2F7',
  },
  detailLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  guaranteeCard: {
     margin: 16,
     padding: 20,
     borderRadius: 12,
     backgroundColor: COLORS.white,
     borderWidth: 1,
     borderColor: '#EEEEEE',
     marginTop: 40,
  },
  guaranteeHeader: {
     flexDirection: 'row',
     alignItems: 'center',
     gap: 12,
     marginBottom: 16,
  },
  miniStamp: {
     width: 40,
     height: 40,
     borderRadius: 20,
     borderWidth: 1,
     borderColor: '#EEEEEE',
     justifyContent: 'center',
     alignItems: 'center',
  },
  guaranteeTitle: {
     color: COLORS.textSecondary,
     fontSize: 12,
     fontWeight: '700',
  },
  cardDashedLine: {
     height: 1,
     borderWidth: 1,
     borderColor: '#EEEEEE',
     borderStyle: 'dashed',
     marginBottom: 16,
  },
  bulletItem: {
     flexDirection: 'row',
     gap: 12,
     marginBottom: 12,
  },
  bullet: {
     width: 6,
     height: 6,
     borderRadius: 3,
     backgroundColor: COLORS.muted,
     marginTop: 6,
  },
  bulletText: {
     color: COLORS.textSecondary,
     fontSize: 13,
     flex: 1,
     lineHeight: 20,
  },
});


export default CustomerTipsScreen;
