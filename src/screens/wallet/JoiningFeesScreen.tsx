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

const JoiningFeesScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Back Button Layout */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Joining Progress</Text>
        <TouchableOpacity style={styles.infoBtn}>
            <MaterialIcons name="info-outline" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Modern Audio Player Bubble */}
        <View style={styles.audioPlayerBubble}>
           <TouchableOpacity style={styles.playBtn}>
              <MaterialIcons name="play-arrow" size={28} color="#fff" />
           </TouchableOpacity>
           <View style={styles.waveformWrap}>
              <View style={styles.waveformDashed} />
              <Text style={styles.audioHint}>Learn how it works</Text>
           </View>
           <TouchableOpacity style={styles.langBtn}>
              <MaterialIcons name="translate" size={20} color={COLORS.primary} />
           </TouchableOpacity>
        </View>

        {/* Milestone Card */}
        <View style={styles.milestoneCard}>
           <View style={styles.milestoneTop}>
               <Text style={styles.milestoneAmount}>₹49</Text>
               <View style={styles.paidBadge}>
                   <MaterialIcons name="check-circle" size={14} color="#10B981" />
                   <Text style={styles.paidText}>Activation Complete</Text>
               </View>
           </View>
           <Text style={styles.milestoneSub}>Deducted from ₹1,799 total</Text>
           <View style={styles.progressBar}>
               <View style={styles.progressFill} />
           </View>
           <View style={styles.milestoneBanner}>
              <MaterialCommunityIcons name="lightbulb-on-outline" size={18} color={COLORS.primary} />
              <Text style={styles.bannerText}>Deductions start only after 20 orders</Text>
           </View>
        </View>

        {/* Timeline Header */}
        <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Instalment Tracker</Text>
            <View style={styles.periodBadge}>
                <Text style={styles.periodText}>Upcoming</Text>
            </View>
        </View>

        {/* Themed Timeline */}
        <View style={styles.timelineArea}>
           {/* Step 1: Completed */}
           <View style={styles.timelineStep}>
              <View style={styles.stepVisual}>
                 <View style={[styles.stepDot, { backgroundColor: COLORS.primary }]}>
                    <MaterialIcons name="check" size={12} color="#fff" />
                 </View>
                 <View style={[styles.stepLine, { backgroundColor: COLORS.primary }]} />
              </View>
              <View style={styles.stepContent}>
                 <View style={styles.stepHeader}>
                    <Text style={styles.stepTitle}>Onboarding Fee Paid</Text>
                    <Text style={styles.stepPrice}>₹49</Text>
                 </View>
                 <Text style={styles.stepDetail}>Successfully processed during joining on 19 Dec 2025</Text>
              </View>
           </View>

           {/* Step 2: Next */}
           <View style={styles.timelineStep}>
              <View style={styles.stepVisual}>
                 <View style={[styles.stepDot, { backgroundColor: '#fff', borderColor: COLORS.primary, borderWidth: 2 }]}>
                    <View style={styles.blinkDot} />
                 </View>
                 <View style={[styles.stepLine, { backgroundColor: '#eee' }]} />
              </View>
              <View style={styles.stepContent}>
                 <View style={styles.stepHeader}>
                    <Text style={[styles.stepTitle, { color: COLORS.primary }]}>1st Instalment Pending</Text>
                    <Text style={styles.stepPrice}>--</Text>
                 </View>
                 <Text style={styles.stepDetail}>Auto-deduct on 16 Mar (minimum 20 orders required)</Text>
              </View>
           </View>
        </View>

        <View style={{ height: 180 }} />
      </ScrollView>

      {/* Floating Action Bar */}
      <View style={styles.bottomBar}>
         <View style={styles.tipCard}>
            <MaterialCommunityIcons name="shield-outline" size={20} color={COLORS.textSecondary} />
            <Text style={styles.tipText}>Clear all instalments now to get 10% cash back in wallet.</Text>
         </View>
         <TouchableOpacity style={styles.fullPayBtn}>
            <Text style={styles.fullPayBtnTxt}>Pay ₹1,750 Now</Text>
         </TouchableOpacity>
      </View>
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
  backBtn: {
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
  infoBtn: {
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
  
  // Audio Player
  audioPlayerBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 40,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  playBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveformWrap: {
    flex: 1,
    paddingHorizontal: 15,
  },
  waveformDashed: {
    height: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderStyle: 'dashed',
    marginBottom: 5,
  },
  audioHint: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '600',
  },
  langBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },

  // Milestone Card
  milestoneCard: {
     backgroundColor: '#fff',
     borderRadius: 24,
     padding: 25,
     marginBottom: 30,
     borderWidth: 1,
     borderColor: '#f0f0f0',
  },
  milestoneTop: {
     flexDirection: 'row',
     justifyContent: 'space-between',
     alignItems: 'center',
  },
  milestoneAmount: {
     fontSize: 36,
     fontWeight: 'bold',
     color: COLORS.textPrimary,
  },
  paidBadge: {
     flexDirection: 'row',
     alignItems: 'center',
     backgroundColor: '#E8F5E9',
     paddingHorizontal: 10,
     paddingVertical: 4,
     borderRadius: 10,
     gap: 5,
  },
  paidText: {
     fontSize: 12,
     color: '#10B981',
     fontWeight: 'bold',
  },
  milestoneSub: {
     fontSize: 14,
     color: COLORS.muted,
     fontWeight: '600',
     marginTop: 4,
  },
  progressBar: {
     height: 8,
     backgroundColor: COLORS.background,
     borderRadius: 4,
     marginTop: 20,
     overflow: 'hidden',
  },
  progressFill: {
     width: '10%', // Visual representative
     height: '100%',
     backgroundColor: COLORS.primary,
     borderRadius: 4,
  },
  milestoneBanner: {
     flexDirection: 'row',
     backgroundColor: COLORS.secondary,
     padding: 12,
     borderRadius: 15,
     marginTop: 20,
     alignItems: 'center',
     gap: 10,
  },
  bannerText: {
     color: COLORS.primary,
     fontSize: 13,
     fontWeight: '700',
     flex: 1,
  },

  // Timeline
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
    paddingHorizontal: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  periodBadge: {
     backgroundColor: '#E0E0E0',
     paddingHorizontal: 12,
     paddingVertical: 4,
     borderRadius: 20,
  },
  periodText: {
     fontSize: 12,
     fontWeight: 'bold',
     color: '#666',
  },
  timelineArea: {
     paddingLeft: 5,
  },
  timelineStep: {
     flexDirection: 'row',
     gap: 20,
  },
  stepVisual: {
     alignItems: 'center',
     width: 24,
  },
  stepDot: {
     width: 24,
     height: 24,
     borderRadius: 12,
     justifyContent: 'center',
     alignItems: 'center',
     zIndex: 2,
  },
  blinkDot: {
     width: 8,
     height: 8,
     borderRadius: 4,
     backgroundColor: COLORS.primary,
  },
  stepLine: {
     width: 2,
     flex: 1,
     marginVertical: -2,
  },
  stepContent: {
     flex: 1,
     paddingBottom: 40,
  },
  stepHeader: {
     flexDirection: 'row',
     justifyContent: 'space-between',
     alignItems: 'center',
  },
  stepTitle: {
     fontSize: 16,
     fontWeight: 'bold',
     color: COLORS.textPrimary,
  },
  stepPrice: {
     fontSize: 16,
     fontWeight: 'bold',
     color: COLORS.textPrimary,
  },
  stepDetail: {
     fontSize: 13,
     color: COLORS.muted,
     marginTop: 5,
     lineHeight: 18,
  },

  // Bottom Bar
  bottomBar: {
     position: 'absolute',
     bottom: 0,
     left: 0,
     right: 0,
     backgroundColor: '#fff',
     padding: 20,
     borderTopLeftRadius: 30,
     borderTopRightRadius: 30,
     shadowColor: '#000',
     shadowOffset: { width: 0, height: -10 },
     shadowOpacity: 0.1,
     shadowRadius: 20,
     elevation: 20,
  },
  tipCard: {
     flexDirection: 'row',
     gap: 15,
     backgroundColor: COLORS.background,
     padding: 15,
     borderRadius: 15,
     marginBottom: 15,
  },
  tipText: {
     fontSize: 12,
     color: COLORS.muted,
     flex: 1,
     lineHeight: 18,
  },
  fullPayBtn: {
     height: 58,
     backgroundColor: COLORS.textPrimary,
     borderRadius: 18,
     justifyContent: 'center',
     alignItems: 'center',
  },
  fullPayBtnTxt: {
     color: '#fff',
     fontSize: 16,
     fontWeight: 'bold',
  },
});

export default JoiningFeesScreen;
