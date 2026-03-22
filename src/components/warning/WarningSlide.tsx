import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../types/type';
import { WarningItem } from './types';

const { width } = Dimensions.get('window');

interface WarningSlideProps {
  item: WarningItem;
}

const WarningSlide: React.FC<WarningSlideProps> = ({ item }) => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const handlePress = () => {
    if (item.action.type === 'navigate') {
      navigation.navigate(item.action.screen as any, item.action.params);
    } else if (item.action.type === 'callback') {
      item.action.fn();
    }
  };

  return (
    <View style={styles.warningBannerSlide}>
      <View style={styles.warningContent}>
        <View style={[styles.iconAccent, { backgroundColor: item.color + '20' }]}>
            <MaterialCommunityIcons
            name={item.icon}
            size={22}
            color={item.color}
            />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.warningTitle}>{item.title}</Text>
          <Text style={styles.warningSubtitle}>{item.sub}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.submitBtn} onPress={handlePress}>
        <Text style={styles.submitBtnText}>{item.btn}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default WarningSlide;

const styles = StyleSheet.create({
  warningBannerSlide: {
    width: width - 30,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  warningContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconAccent: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  warningTitle: { fontSize: 13, fontWeight: '700', color: '#000' },
  warningSubtitle: { fontSize: 11, color: '#666', marginTop: 1 },
  submitBtn: {
    backgroundColor: '#000',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginLeft: 10,
  },
  submitBtnText: { fontSize: 11, fontWeight: 'bold', color: '#fff' },
});
