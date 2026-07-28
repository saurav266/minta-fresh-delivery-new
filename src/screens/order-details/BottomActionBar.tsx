import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  PickupOrderButton,
  DeliverOrderButton,
  AcceptOrderButton,
  RejectOrderButton,
} from '../../components/order/order.action';
import { styles } from './styles';

export interface BottomActionBarProps {
    orderId: string;
    status: string;
    isAccepted?: boolean;
}

export const BottomActionBar: React.FC<BottomActionBarProps> = ({
    orderId,
    status,
    isAccepted = true,
}) => {
    // If order is completed or cancelled, no bottom bar needed
    if (status === 'DELIVERED' || status === 'CANCELLED' || status === 'REFUNDED') {
        return null;
    }

    // If order has NOT been accepted by delivery partner yet, show Accept & Reject buttons
    if (!isAccepted) {
        return (
            <View style={styles.bottomBar}>
                <View style={localStyles.actionRow}>
                    <RejectOrderButton
                        orderId={orderId}
                        type="text"
                        style={localStyles.flexButton}
                    />
                    <AcceptOrderButton
                        orderId={orderId}
                        type="text"
                        style={localStyles.flexButton}
                    />
                </View>
            </View>
        );
    }

    // If order HAS been accepted by delivery partner:
    if (status === 'OUT_FOR_DELIVERY') {
        return (
            <View style={styles.bottomBar}>
                <DeliverOrderButton
                    orderId={orderId}
                    type="text"
                    style={styles.deliverButton}
                />
            </View>
        );
    }

    // Default for accepted orders prior to out for delivery (READY_FOR_PICKUP, PREPARING, VENDOR_ACCEPTED, etc.)
    return (
        <View style={styles.bottomBar}>
            <PickupOrderButton
                orderId={orderId}
                type="text"
                style={[styles.deliverButton, { backgroundColor: '#22C55E', shadowColor: '#22C55E' }]}
            />
        </View>
    );
};

const localStyles = StyleSheet.create({
    actionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        width: '100%',
    },
    flexButton: {
        flex: 1,
        height: 48,
    },
});
