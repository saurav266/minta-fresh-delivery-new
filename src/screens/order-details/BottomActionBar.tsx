import React from 'react';
import { View } from 'react-native';
import { PickupOrderButton, DeliverOrderButton } from '../../components/order/order.action';
import { styles } from './styles';

export interface BottomActionBarProps {
    orderId: string;
    status: string;
}

export const BottomActionBar: React.FC<BottomActionBarProps> = ({ orderId, status }) => {
    if (status !== 'READY_FOR_PICKUP' && status !== 'OUT_FOR_DELIVERY') return null;
    return (
        <View style={styles.bottomBar}>
            {status === 'READY_FOR_PICKUP' ? (
                <PickupOrderButton
                    orderId={orderId}
                    type="text"
                    style={[styles.deliverButton, { backgroundColor: '#22C55E', shadowColor: '#22C55E' }]}
                />
            ) : (
                <DeliverOrderButton
                    orderId={orderId}
                    type="text"
                    style={styles.deliverButton}
                />
            )}
        </View>
    );
};
