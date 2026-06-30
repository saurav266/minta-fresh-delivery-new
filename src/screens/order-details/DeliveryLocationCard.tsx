import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './styles';

export interface DeliveryLocationCardProps {
    customer: any;
    isAssigned: boolean;
    estimatedDelivery?: string | null;
    handleCall: (phoneNumber: string) => void;
    handleOpenMap: (latitude?: number | null, longitude?: number | null) => void;
    safeFormat: (dateStr: string | null | undefined, formatStr: string) => string;
}

export const DeliveryLocationCard: React.FC<DeliveryLocationCardProps> = ({
    customer,
    isAssigned,
    estimatedDelivery,
    handleCall,
    handleOpenMap,
    safeFormat,
}) => {
    if (!customer) return null;
    return (
        <View style={styles.locationCard}>
            <View style={{ padding: 16 }}>
                <Text style={styles.locationHeader}>Delivery Location</Text>
                <Text style={styles.locationName}>{isAssigned ? (customer.receiverName || 'Guest User') : 'Customer (Accept order to view)'}</Text>
                <View>
                    <Text style={styles.locationAddress}>{isAssigned ? (customer.completeAddress || customer.mainAddress) : `${customer.mainAddress || 'Customer Location'} (Accept order to view full address)`}</Text>
                    {isAssigned && estimatedDelivery && (
                        <Text style={styles.locationSubtext}>Est. Delivery: {safeFormat(estimatedDelivery, 'h:mm a')}</Text>
                    )}
                </View>
            </View>
            {isAssigned && (
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.actionButton} onPress={() => handleCall(customer.receiverContact)}>
                        <Icon name="call" size={20} color="#8819c8" />
                        <Text style={styles.actionButtonText}>Call Customer</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionButton, styles.actionButtonPrimary]} onPress={() => handleOpenMap(customer.latitude, customer.longitude)}>
                        <Icon name="navigation" size={20} color="#ffffff" />
                        <Text style={[styles.actionButtonText, styles.actionButtonTextPrimary]}>Navigate</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
};
