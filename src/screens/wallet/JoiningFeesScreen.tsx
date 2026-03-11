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

const JoiningFeesScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Joining fees</Text>
        </View>
        <TouchableOpacity style={styles.headerRight}>
          <MaterialIcons name="info-outline" size={24} color={COLORS.textPrimary} />
          <Text style={styles.infoText}>Info</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Audio Player Placeholder */}
        <View style={styles.audioPlayer}>
          <TouchableOpacity style={styles.playButton}>
            <MaterialIcons name="play-arrow" size={32} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <View style={styles.waveformContainer}>
             <Text style={styles.waveform}>•|•||||||||||||••||||||••||||••</Text>
             <Text style={styles.audioTime}>--:--</Text>
          </View>
          <View style={styles.langButton}>
             <MaterialIcons name="translate" size={20} color={COLORS.textPrimary} />
          </View>
        </View>

        {/* Main Balance Card */}
        <View style={styles.balanceCard}>
           <Text style={styles.balanceAmount}>₹49</Text>
           <Text style={styles.balanceSub}>paid out of ₹1799</Text>
           <View style={styles.bottomBanner}>
              <Text style={styles.bannerText}>Deduction starts only after 20 orders</Text>
           </View>
        </View>

        {/* Section Title */}
        <View style={styles.sectionDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>YOUR INSTALMENTS</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Timeline */}
        <View style={styles.timeline}>
           <View style={styles.timelineItem}>
              <View style={styles.iconCol}>
                 <View style={styles.checkOutline}>
                    <MaterialIcons name="check" size={16} color={COLORS.white} />
                 </View>
                 <View style={styles.timelineLine} />
              </View>
              <View style={styles.contentCol}>
                 <View style={styles.itemHeader}>
                    <Text style={styles.itemTitle}>Paid during joining</Text>
                    <Text style={styles.itemAmount}>₹49</Text>
                 </View>
                 <Text style={styles.itemDate}>19 Dec</Text>
              </View>
           </View>

           <View style={styles.timelineItem}>
              <View style={styles.iconCol}>
                 <View style={styles.dotOutline} />
              </View>
              <View style={styles.contentCol}>
                 <View style={styles.itemHeader}>
                    <Text style={styles.itemTitle}>1st Instalment</Text>
                 </View>
                 <Text style={styles.itemDate}>to be deducted on 16 Mar if 20 orders is completed</Text>
              </View>
           </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.footer}>
         <View style={styles.infoBanner}>
            <MaterialIcons name="lightbulb-outline" size={20} color={COLORS.white} />
            <Text style={styles.infoBannerText}>You can also pay all your remaining instalment</Text>
         </View>
         <TouchableOpacity style={styles.payButton}>
            <Text style={styles.payButtonText}>Pay ₹1750 now</Text>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  headerRight: {
     flexDirection: 'row',
     alignItems: 'center',
     gap: 4,
  },
  infoText: {
     color: COLORS.textPrimary,
     fontSize: 16,
     fontWeight: '700',
  },
  scrollContent: {
    padding: 16,
  },
  audioPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5E5EA',
    padding: 12,
    borderRadius: 40,
    marginBottom: 20,
    gap: 12,
  },
  playButton: {
     backgroundColor: COLORS.white,
     width: 44,
     height: 44,
     borderRadius: 22,
     justifyContent: 'center',
     alignItems: 'center',
  },
  waveformContainer: {
     flex: 1,
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'space-between',
  },
  waveform: {
     color: COLORS.textSecondary,
     fontSize: 12,
     letterSpacing: 1,
  },
  audioTime: {
     color: COLORS.muted,
     fontSize: 12,
  },
  langButton: {
     backgroundColor: COLORS.white,
     width: 36,
     height: 36,
     borderRadius: 18,
     justifyContent: 'center',
     alignItems: 'center',
  },
  balanceCard: {
     backgroundColor: COLORS.white,
     borderRadius: 12,
     padding: 24,
     marginBottom: 32,
     borderWidth: 1,
     borderColor: '#EEEEEE',
     elevation: 2,
     shadowColor: '#000',
     shadowOffset: { width: 0, height: 1 },
     shadowOpacity: 0.1,
     shadowRadius: 2,
  },
  balanceAmount: {
     color: COLORS.textPrimary,
     fontSize: 32,
     fontWeight: '800',
  },
  balanceSub: {
     color: COLORS.textSecondary,
     fontSize: 16,
     marginTop: 4,
  },
  bottomBanner: {
     backgroundColor: '#F0F7FF',
     marginHorizontal: -24,
     marginBottom: -24,
     marginTop: 24,
     padding: 12,
     borderBottomLeftRadius: 12,
     borderBottomRightRadius: 12,
  },
  bannerText: {
     color: '#007AFF',
     fontSize: 14,
     fontWeight: '600',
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
    color: COLORS.muted,
    letterSpacing: 0.5,
  },
  timeline: {
     paddingLeft: 8,
  },
  timelineItem: {
     flexDirection: 'row',
  },
  iconCol: {
     alignItems: 'center',
     width: 40,
  },
  checkOutline: {
     width: 24,
     height: 24,
     borderRadius: 12,
     backgroundColor: COLORS.textPrimary,
     justifyContent: 'center',
     alignItems: 'center',
  },
  dotOutline: {
     width: 24,
     height: 24,
     borderRadius: 12,
     borderWidth: 4,
     borderColor: COLORS.textPrimary,
  },
  timelineLine: {
     width: 2,
     height: 40,
     backgroundColor: COLORS.textPrimary,
  },
  contentCol: {
     flex: 1,
     paddingBottom: 40,
     paddingLeft: 8,
  },
  itemHeader: {
     flexDirection: 'row',
     justifyContent: 'space-between',
     alignItems: 'center',
  },
  itemTitle: {
     color: COLORS.textPrimary,
     fontSize: 16,
     fontWeight: '700',
  },
  itemAmount: {
     color: COLORS.textPrimary,
     fontSize: 16,
     fontWeight: '700',
  },
  itemDate: {
     color: COLORS.textSecondary,
     fontSize: 13,
     marginTop: 4,
  },
  footer: {
     backgroundColor: COLORS.white,
  },
  infoBanner: {
     flexDirection: 'row',
     alignItems: 'center',
     backgroundColor: COLORS.primary, // Using theme purple
     padding: 12,
     gap: 12,
  },
  infoBannerText: {
     color: COLORS.white,
     fontSize: 14,
     fontWeight: '600',
  },
  payButton: {
     backgroundColor: COLORS.textPrimary,
     margin: 16,
     paddingVertical: 16,
     borderRadius: 8,
     alignItems: 'center',
  },
  payButtonText: {
     color: COLORS.white,
     fontSize: 18,
     fontWeight: '700',
  },
});


export default JoiningFeesScreen;
