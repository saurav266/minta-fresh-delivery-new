import React from "react";
import { 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator,
  Alert,
  Text
} from "react-native";
import Icon from 'react-native-vector-icons/MaterialIcons';
import { 
  useAcceptOrder, 
  useRejectOrder, 
  useMarkOrderOutForDelivery, 
  useMarkOrderDelivered 
} from "../../api/hooks/useOrder";
import { COLORS } from "../../themes/theme";

interface ButtonProps {
    orderId: string;
    type?: 'icon' | 'text';
    disabled?: boolean;
}

interface OtpButtonProps extends ButtonProps {
    pickupOtp?: string;
    dropOtp?: string;
}

/**
 * Professional Accept Order Button
 */
export const AcceptOrderButton = ({ orderId, type = 'icon' }: ButtonProps) => {
    const { mutate: acceptOrder, isPending } = useAcceptOrder();
    
    return (
        <TouchableOpacity 
            style={[
                styles.button, 
                type === 'icon' ? styles.iconButton : styles.textButton, 
                styles.acceptButton, 
                isPending && styles.disabledButton
            ]} 
            onPress={() => acceptOrder(orderId)} 
            disabled={isPending}
            activeOpacity={0.7}
        >
            {isPending ? (
                <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
                type === 'icon' ? (
                    <Icon name="check" size={26} color={COLORS.white} />
                ) : (
                    <Text style={styles.buttonText}>Accept</Text>
                )
            )}
        </TouchableOpacity>
    );
}

/**
 * Professional Reject Order Button
 */
export const RejectOrderButton = ({ orderId, type = 'icon' }: ButtonProps) => {
    const { mutate: rejectOrder, isPending } = useRejectOrder();
    
    const handleReject = () => {
        Alert.alert(
            "Reject Order",
            "Are you sure you want to reject this delivery request?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Reject", 
                    style: "destructive", 
                    onPress: () => rejectOrder({ orderId, payload: {} }) 
                }
            ]
        );
    };

    return (
        <TouchableOpacity 
            style={[
                styles.button, 
                type === 'icon' ? styles.iconButton : styles.textButton, 
                styles.rejectButton, 
                isPending && styles.disabledButton
            ]} 
            onPress={handleReject} 
            disabled={isPending}
            activeOpacity={0.7}
        >
            {isPending ? (
                <ActivityIndicator size="small" color="#EF4444" />
            ) : (
                type === 'icon' ? (
                    <Icon name="close" size={26} color="#EF4444" />
                ) : (
                    <Text style={[styles.buttonText, styles.rejectText]}>Reject</Text>
                )
            )}
        </TouchableOpacity>
    );
}

/**
 * Professional Pickup Order Button (Out for Delivery)
 */
export const PickupOrderButton = ({ orderId, pickupOtp, type = 'icon', disabled }: OtpButtonProps) => {
    const { mutate: pickupOrder, isPending } = useMarkOrderOutForDelivery();
    
    return (
        <TouchableOpacity 
            style={[
                styles.button, 
                type === 'icon' ? styles.iconButton : styles.textButton, 
                styles.pickupButton, 
                (isPending || disabled) && styles.disabledButton
            ]} 
            onPress={() => pickupOrder({ orderId, payload: { pickupOtp: pickupOtp || "" } })} 
            disabled={isPending || disabled || !pickupOtp}
            activeOpacity={0.7}
        >
            {isPending ? (
                <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
                type === 'icon' ? (
                    <Icon name="local-shipping" size={26} color={COLORS.white} />
                ) : (
                    <Text style={styles.buttonText}>Mark as Pickup</Text>
                )
            )}
        </TouchableOpacity>
    );
}

/**
 * Professional Deliver Order Button
 */
export const DeliverOrderButton = ({ orderId, dropOtp, type = 'icon', disabled }: OtpButtonProps) => {
    const { mutate: deliverOrder, isPending } = useMarkOrderDelivered();
    
    return (
        <TouchableOpacity 
            style={[
                styles.button, 
                type === 'icon' ? styles.iconButton : styles.textButton, 
                styles.deliverButton, 
                (isPending || disabled) && styles.disabledButton
            ]} 
            onPress={() => deliverOrder({ orderId, payload: { dropOtp: dropOtp || "" } })} 
            disabled={isPending || disabled || !dropOtp}
            activeOpacity={0.7}
        >
            {isPending ? (
                <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
                type === 'icon' ? (
                    <Icon name="home" size={26} color={COLORS.white} />
                ) : (
                    <Text style={styles.buttonText}>Mark as Delivered</Text>
                )
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
    },
    iconButton: {
        width: 48,
        borderRadius: 24,
    },
    textButton: {
        paddingHorizontal: 24,
        borderRadius: 12,
        minWidth: 120,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 15,
        fontWeight: 'bold',
    },
    rejectText: {
        color: '#EF4444',
    },
    acceptButton: {
        backgroundColor: COLORS.primary,
    },
    pickupButton: {
        backgroundColor: '#22C55E',
    },
    deliverButton: {
        backgroundColor: '#3B82F6',
    },
    rejectButton: {
        backgroundColor: COLORS.white,
        borderWidth: 1.5,
        borderColor: '#EF4444',
    },
    disabledButton: {
        opacity: 0.5,
    }
});
