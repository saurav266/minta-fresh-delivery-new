import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';

export interface OrderHeaderInfoProps {
    orderNumber: string;
    placedAt?: string | null;
    paymentMethod: string;
    status: string;
    safeFormat: (dateStr: string | null | undefined, formatStr: string) => string;
    getStatusColor: (status: string) => string;
}

export const OrderHeaderInfo: React.FC<OrderHeaderInfoProps> = ({
    orderNumber,
    placedAt,
    paymentMethod,
    status,
    safeFormat,
    getStatusColor,
}) => {
    return (
        <View style={styles.orderHeader}>
            <View style={styles.headerRow}>
                <View style={[styles.headerItem, styles.headerItemLastInRow]}>
                    <Text style={styles.label}>Order ID</Text>
                    <Text style={styles.value}>#{orderNumber.split('-').pop()}</Text>
                </View>
                <View style={styles.headerItem}>
                    <Text style={styles.label}>Placed On</Text>
                    <Text style={styles.value}>{safeFormat(placedAt, 'MMM d, h:mm a')}</Text>
                </View>
            </View>
            <View style={styles.headerRow}>
                <View style={[styles.headerItem, styles.headerItemBottomRow, styles.headerItemLastInRow]}>
                    <Text style={styles.label}>Payment</Text>
                    <Text style={styles.value}>{paymentMethod.replace(/_/g, ' ')}</Text>
                </View>
                <View style={[styles.headerItem, styles.headerItemBottomRow]}>
                    <Text style={styles.label}>Status</Text>
                    <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(status)}15` }]}>
                        <Text style={[styles.statusText, { color: getStatusColor(status) }]}>{status.replace(/_/g, ' ')}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};
