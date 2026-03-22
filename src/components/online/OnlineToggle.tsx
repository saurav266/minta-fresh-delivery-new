import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useOnlineStatusMutation } from '../../api/hooks/useOnlineStatus';

interface OnlineToggleProps {
  isOnline: boolean;
  deliveryPartnerId: string;
}

const OnlineToggle: React.FC<OnlineToggleProps> = ({ isOnline, deliveryPartnerId }) => {
  const { mutate, isPending } = useOnlineStatusMutation(deliveryPartnerId);

  const handleToggle = () => {
    mutate(!isOnline);
  };

  return (
    <TouchableOpacity
      style={[styles.onlineButton, { backgroundColor: isOnline ? '#10B981' : '#F5F5F5' }]}
      onPress={handleToggle}
      disabled={isPending}
    >
      <View style={[styles.statusIndicator, { backgroundColor: isOnline ? '#fff' : '#888' }]} />
      <Text style={[styles.onlineButtonText, { color: isOnline ? '#fff' : '#888' }]}>
        {isPending ? '...' : (isOnline ? 'ONLINE' : 'OFFLINE')}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  onlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  onlineButtonText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
});

export default OnlineToggle;
