import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './styles';

export interface PickupLocationCardProps {
    vendor: any;
    isAssigned: boolean;
    handleCall: (phoneNumber: string) => void;
    handleOpenMap: (latitude?: number | null, longitude?: number | null) => void;
}

export const PickupLocationCard: React.FC<PickupLocationCardProps> = ({
    vendor,
    isAssigned,
    handleCall,
    handleOpenMap,
}) => {
    if (!vendor) return null;
    return (
        <View style={styles.locationCard}>
            <View style={{ padding: 16 }}>
                <Text style={styles.locationHeader}>Pickup Location</Text>
                <Text style={styles.locationName}>{vendor.shopName}</Text>
                <View>
                    <Text style={styles.locationAddress}>{isAssigned ? (vendor.completeAddress || vendor.mainAddress) : `${vendor.mainAddress || 'Store Location'} (Accept order to view full address)`}</Text>
                </View>
            </View>
            {isAssigned && (
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.actionButton} onPress={() => handleCall(vendor.mobile)}>
                        <Icon name="call" size={20} color="#8819c8" />
                        <Text style={styles.actionButtonText}>Call Vendor</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionButton, styles.actionButtonPrimary]} onPress={() => handleOpenMap(vendor.latitude, vendor.longitude)}>
                        <Icon name="navigation" size={20} color="#ffffff" />
                        <Text style={[styles.actionButtonText, styles.actionButtonTextPrimary]}>Navigate</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
};
