import React, { useState } from 'react';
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

const EarningsScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Week');

  const tabs = ['Day', 'Week', 'Month'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Premium Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analytics</Text>
        <TouchableOpacity style={styles.shareButton}>
          <MaterialCommunityIcons name="export-variant" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Tabs - Sleek Pill Design */}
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

        {/* Amount & Date Card */}
        <View style={styles.periodSummaryCard}>
          <View style={styles.dateSelector}>
              <TouchableOpacity>
                <MaterialIcons name="chevron-left" size={24} color={COLORS.muted} />
              </TouchableOpacity>
              <Text style={styles.currentPeriod}>09 Mar - 15 Mar</Text>
              <TouchableOpacity>
                <MaterialIcons name="chevron-right" size={24} color="#CCC" />
              </TouchableOpacity>
          </View>
          <Text style={styles.totalAmount}>₹0</Text>
          <View style={styles.growthBadge}>
             <MaterialIcons name="trending-up" size={14} color="#10B981" />
             <Text style={styles.growthValue}>0% vs last {activeTab.toLowerCase()}</Text>
          </View>
        </View>

        {/* Visual Chart Area */}
        <View style={styles.chartContainer}>
           <View style={styles.chartHeader}>
               <Text style={styles.chartTitle}>Daily Activity</Text>
               <MaterialIcons name="sort" size={20} color={COLORS.muted} />
           </View>
           
           <View style={styles.chartVisual}>
              {[9, 10, 11, 12, 13, 14, 15].map((day) => (
                 <View key={day} style={styles.chartColumn}>
                    <View style={styles.chartBarPlaceholder} />
                    <Text style={styles.chartLabel}>{day}</Text>
                 </View>
              ))}
           </View>
        </View>

        {/* Stats Grid - Consistent with Home Screen Snapshots */}
        <View style={styles.statsGrid}>
            <View style={[styles.statCard, { backgroundColor: COLORS.secondary }]}>
                <MaterialCommunityIcons name="moped" size={24} color={COLORS.primary} />
                <View>
                    <Text style={styles.statVal}>0</Text>
                    <Text style={styles.statTitle}>Gigs Done</Text>
                </View>
            </View>
            <View style={[styles.statCard, { backgroundColor: '#E0F2F1' }]}>
                <MaterialCommunityIcons name="clock-outline" size={24} color="#00897B" />
                <View>
                    <Text style={styles.statVal}>0h 0m</Text>
                    <Text style={styles.statTitle}>On Duty</Text>
                </View>
            </View>
        </View>

        {/* Detailed Breakdown */}
        <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Breakdown</Text>
            <TouchableOpacity><Text style={styles.viewMore}>Incentives Guide</Text></TouchableOpacity>
        </View>

        <View style={styles.breakdownList}>
          <View style={styles.breakdownCard}>
             <View style={styles.brLeft}>
                 <View style={[styles.brIcon, { backgroundColor: '#EDE7F6' }]}>
                    <MaterialCommunityIcons name="wallet-outline" size={20} color={COLORS.primary} />
                 </View>
                 <Text style={styles.brLabel}>Order Pay</Text>
             </View>
             <Text style={styles.brValue}>₹0</Text>
          </View>

          <View style={styles.breakdownCard}>
             <View style={styles.brLeft}>
                 <View style={[styles.brIcon, { backgroundColor: '#E1F5FE' }]}>
                    <MaterialCommunityIcons name="star-outline" size={20} color="#0288D1" />
                 </View>
                 <Text style={styles.brLabel}>Incentives</Text>
             </View>
             <Text style={styles.brValue}>₹0</Text>
          </View>

          <View style={styles.breakdownCard}>
             <View style={styles.brLeft}>
                 <View style={[styles.brIcon, { backgroundColor: '#FBE9E7' }]}>
                    <MaterialCommunityIcons name="plus-circle-outline" size={20} color="#D84315" />
                 </View>
                 <Text style={styles.brLabel}>Other Bonuses</Text>
             </View>
             <Text style={styles.brValue}>₹0</Text>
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
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: 20,
  },
  
  // Tabs
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 6,
    borderRadius: 18,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
  },
  activeTabButton: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.muted,
  },
  activeTabText: {
    color: '#fff',
  },

  // Period Summary
  periodSummaryCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 15,
  },
  currentPeriod: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  totalAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    marginTop: 15,
    gap: 5,
  },
  growthValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10B981',
  },

  // Chart
  chartContainer: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  chartVisual: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 100,
  },
  chartColumn: {
    alignItems: 'center',
    flex: 1,
  },
  chartBarPlaceholder: {
    width: 6,
    height: 10, // Default state
    backgroundColor: '#f5f5f5',
    borderRadius: 3,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    borderStyle: 'dashed',
  },
  chartLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.muted,
  },

  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 25,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 20,
    gap: 12,
  },
  statVal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  statTitle: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: '600',
  },

  // Breakdown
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
  viewMore: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  breakdownList: {
    gap: 12,
    paddingBottom: 20,
  },
  breakdownCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  brLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  brIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  brValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
});

export default EarningsScreen;
