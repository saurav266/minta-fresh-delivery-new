import React, { useState } from 'react';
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

const EarningsScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Week');

  const tabs = ['Day', 'Week', 'Month'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Earnings</Text>
        <TouchableOpacity style={styles.shareButton}>
          <MaterialIcons name="share" size={24} color="#000" />
          <Text style={styles.shareText}>Share</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Tabs */}
        <View style={styles.tabContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabButton,
                activeTab === tab && styles.activeTabButton,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Date Selector Card */}
        <View style={styles.dateSelectorCard}>
          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeText}>09 Mar - 15 Mar</Text>
            <MaterialIcons name="arrow-drop-down" size={20} color="#666" />
          </View>
          <View style={styles.amountContainer}>
            <TouchableOpacity>
              <MaterialIcons name="chevron-left" size={32} color="#000" />
            </TouchableOpacity>
            <Text style={styles.totalAmount}>₹0</Text>
            <TouchableOpacity>
              <MaterialIcons name="chevron-right" size={32} color="#CCC" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Earnings Chart / Stats Card */}
        <View style={styles.mainCard}>
          <Text style={styles.chartTitle}>9 Mar - 15 Mar 2026</Text>
          
          {/* Chart Placeholder */}
          <View style={styles.chartArea}>
             <View style={styles.chartGrid}>
                {[9, 10, 11, 12, 13, 14, 15].map((day) => (
                   <View key={day} style={styles.chartCol}>
                      <Text style={styles.chartValue}>₹0</Text>
                      <View style={styles.chartDashedLine} />
                      <Text style={styles.chartLabel}>{day}</Text>
                   </View>
                ))}
             </View>
          </View>

          <View style={styles.divider} />

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
            <View style={styles.verticalDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>00:00 hrs</Text>
              <Text style={styles.statLabel}>Time on order</Text>
            </View>
          </View>
        </View>

        {/* Earnings List */}
        <View style={styles.breakdownList}>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Order earning</Text>
            <Text style={styles.breakdownValue}>₹0</Text>
          </View>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Incentive</Text>
            <Text style={styles.breakdownValue}>₹0</Text>
          </View>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Other earnings</Text>
            <Text style={styles.breakdownValue}>₹0</Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  shareText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  scrollContent: {
    padding: 16,
  },
  tabContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#000',
    alignItems: 'center',
  },
  activeTabButton: {
    backgroundColor: '#000',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
  activeTabText: {
    color: COLORS.white,
  },
  dateSelectorCard: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  dateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5E5EA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  dateBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  totalAmount: {
    fontSize: 36,
    fontWeight: '800',
    color: '#000',
  },
  mainCard: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
    marginBottom: 40,
  },
  chartArea: {
    height: 120,
    marginBottom: 20,
  },
  chartGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '100%',
  },
  chartCol: {
    alignItems: 'center',
    flex: 1,
  },
  chartValue: {
    fontSize: 10,
    color: '#666',
    marginBottom: 4,
  },
  chartDashedLine: {
    width: '100%',
    height: 1,
    borderWidth: 1,
    borderColor: '#CCC',
    borderStyle: 'dashed',
    borderRadius: 1,
    marginBottom: 8,
  },
  chartLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#000',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginVertical: 16,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000',
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  verticalDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E5E5EA',
  },
  breakdownList: {
    gap: 12,
  },
  breakdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    padding: 16,
    borderRadius: 12,
  },
  breakdownLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  breakdownValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
});

export default EarningsScreen;
