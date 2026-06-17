import React, { useState } from "react";
import { 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator,
  Alert,
  Text,
  Modal,
  TextInput,
  View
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
    style?: any;
}

interface OtpButtonProps extends ButtonProps {
    pickupOtp?: string;
    dropOtp?: string;
}

/**
 * Professional Accept Order Button
 */
export const AcceptOrderButton = ({ orderId, type = 'icon', disabled, style }: ButtonProps) => {
    const { mutate: acceptOrder, isPending } = useAcceptOrder();
    
    return (
        <TouchableOpacity 
            style={[
                styles.button, 
                type === 'icon' ? styles.iconButton : styles.textButton, 
                styles.acceptButton, 
                (isPending || disabled) && styles.disabledButton,
                style
            ]} 
            onPress={() => acceptOrder(orderId)} 
            disabled={isPending || disabled}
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
export const RejectOrderButton = ({ orderId, type = 'icon', disabled, style }: ButtonProps) => {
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
                (isPending || disabled) && styles.disabledButton,
                style
            ]} 
            onPress={handleReject} 
            disabled={isPending || disabled}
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
 * Professional Pickup Order Button (Out for Delivery) with integrated OTP modal
 */
export const PickupOrderButton = ({ orderId, type = 'icon', disabled, style }: OtpButtonProps) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [otp, setOtp] = useState("");
    const { mutate: pickupOrder, isPending } = useMarkOrderOutForDelivery();
    
    const handleConfirm = () => {
        if (!otp || otp.length !== 4) {
            Alert.alert("Error", "Please enter a valid 4-digit OTP.");
            return;
        }
        pickupOrder(
            { orderId, payload: { pickupOtp: otp } },
            {
                onSuccess: () => {
                    setModalVisible(false);
                    setOtp("");
                }
            }
        );
    };

    return (
        <>
            <TouchableOpacity 
                style={[
                    styles.button, 
                    type === 'icon' ? styles.iconButton : styles.textButton, 
                    styles.pickupButton, 
                    (isPending || disabled) && styles.disabledButton,
                    style
                ]} 
                onPress={() => setModalVisible(true)} 
                disabled={isPending || disabled}
                activeOpacity={0.7}
            >
                {isPending ? (
                    <ActivityIndicator size="small" color={COLORS.white} />
                ) : (
                    type === 'icon' ? (
                        <Icon name="local-shipping" size={26} color={COLORS.white} />
                    ) : (
                        <Text style={styles.buttonText}>Mark as Picked Up</Text>
                    )
                )}
            </TouchableOpacity>

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => {
                    if (!isPending) {
                        setModalVisible(false);
                        setOtp("");
                    }
                }}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Confirm Pickup</Text>
                        <Text style={styles.modalSubtitle}>Please enter the 4-digit OTP shared by the vendor.</Text>
                        
                        <TextInput
                            style={styles.otpInput}
                            placeholder="0 0 0 0"
                            placeholderTextColor="#A0AEC0"
                            keyboardType="number-pad"
                            maxLength={4}
                            value={otp}
                            onChangeText={setOtp}
                            editable={!isPending}
                        />

                        <View style={styles.modalActions}>
                            <TouchableOpacity 
                                style={[styles.modalButton, styles.cancelButton]} 
                                onPress={() => {
                                    setModalVisible(false);
                                    setOtp("");
                                }}
                                disabled={isPending}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={[styles.modalButton, styles.confirmButton]} 
                                onPress={handleConfirm}
                                disabled={isPending}
                            >
                                {isPending ? (
                                    <ActivityIndicator size="small" color={COLORS.white} />
                                ) : (
                                    <Text style={styles.confirmButtonText}>Verify</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </>
    );
}

/**
 * Professional Deliver Order Button with integrated OTP modal
 */
export const DeliverOrderButton = ({ orderId, type = 'icon', disabled, style }: OtpButtonProps) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [otp, setOtp] = useState("");
    const { mutate: deliverOrder, isPending } = useMarkOrderDelivered();
    
    const handleConfirm = () => {
        if (!otp || otp.length !== 4) {
            Alert.alert("Error", "Please enter a valid 4-digit OTP.");
            return;
        }
        deliverOrder(
            { orderId, payload: { dropOtp: otp } },
            {
                onSuccess: () => {
                    setModalVisible(false);
                    setOtp("");
                }
            }
        );
    };

    return (
        <>
            <TouchableOpacity 
                style={[
                    styles.button, 
                    type === 'icon' ? styles.iconButton : styles.textButton, 
                    styles.deliverButton, 
                    (isPending || disabled) && styles.disabledButton,
                    style
                ]} 
                onPress={() => setModalVisible(true)} 
                disabled={isPending || disabled}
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

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => {
                    if (!isPending) {
                        setModalVisible(false);
                        setOtp("");
                    }
                }}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Confirm Delivery</Text>
                        <Text style={styles.modalSubtitle}>Please enter the 4-digit OTP shared by the customer.</Text>
                        
                        <TextInput
                            style={styles.otpInput}
                            placeholder="0 0 0 0"
                            placeholderTextColor="#A0AEC0"
                            keyboardType="number-pad"
                            maxLength={4}
                            value={otp}
                            onChangeText={setOtp}
                            editable={!isPending}
                        />

                        <View style={styles.modalActions}>
                            <TouchableOpacity 
                                style={[styles.modalButton, styles.cancelButton]} 
                                onPress={() => {
                                    setModalVisible(false);
                                    setOtp("");
                                }}
                                disabled={isPending}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={[styles.modalButton, styles.confirmButton]} 
                                onPress={handleConfirm}
                                disabled={isPending}
                            >
                                {isPending ? (
                                    <ActivityIndicator size="small" color={COLORS.white} />
                                ) : (
                                    <Text style={styles.confirmButtonText}>Verify</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </>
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
        backgroundColor: '#8819c8', // Modified to match theme color
    },
    rejectButton: {
        backgroundColor: COLORS.white,
        borderWidth: 1.5,
        borderColor: '#EF4444',
    },
    disabledButton: {
        opacity: 0.5,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#ffffff',
        width: '100%',
        maxWidth: 320,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 15,
        elevation: 10,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 8,
    },
    modalSubtitle: {
        fontSize: 13,
        color: '#666666',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 18,
    },
    otpInput: {
        width: '100%',
        height: 50,
        borderWidth: 1.5,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: 10,
        color: '#1E293B',
        backgroundColor: '#F8FAFC',
        marginBottom: 20,
    },
    modalActions: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        gap: 10,
    },
    modalButton: {
        flex: 1,
        height: 44,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: '#F1F5F9',
    },
    confirmButton: {
        backgroundColor: '#8819c8',
    },
    cancelButtonText: {
        color: '#64748B',
        fontWeight: '600',
        fontSize: 14,
    },
    confirmButtonText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
