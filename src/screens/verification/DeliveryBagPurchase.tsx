import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    ActivityIndicator,
    StatusBar,
    Dimensions,
    Image,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppNavigation } from '../../types/type';
import { updateDeliveryPartner } from '../../services/delivery.service';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../themes/theme';
import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';

const { width } = Dimensions.get('window');

const DeliveryBagPurchase = ({ navigation }: AppNavigation) => {
    const [loading, setLoading] = useState(false);
    const { deliveryId } = useAuth();
    const { data: currentDelivery, refetch } = useDeliveryPartner(deliveryId as string);
    const insets = useSafeAreaInsets();

    const handlePurchase = async () => {
        setLoading(true);
        try {
            const payload: any = {
                status: 'ADDRESS_NOT_FILLED',
            };

            await updateDeliveryPartner(deliveryId!, payload);
            refetch();
            if (currentDelivery?.data?.status === 'APPROVED') {
                navigation.goBack();
            } else {
                navigation.navigate('AddAddress');
            }
        } catch (error) {
            console.error('❌ Error in handlePurchase:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

            <SafeAreaView style={styles.content}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Icon name="arrow-left" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Delivery Equipment</Text>
                </View>

                <View style={styles.mainContent}>
                    <View style={styles.imageContainer}>
                        <View style={styles.iconCircle}>
                            <Icon name="shopping" size={80} color={COLORS.primary} />
                        </View>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Required</Text>
                        </View>
                    </View>

                    <Text style={styles.title}>Get Your Delivery Bag</Text>
                    <Text style={styles.description}>
                        To start delivering with Minta Fresh, you need an insulated delivery bag to keep items fresh and professional.
                    </Text>

                    <View style={styles.benefitCard}>
                        <View style={styles.benefitItem}>
                            <Icon name="thermometer" size={24} color={COLORS.primary} />
                            <View style={styles.benefitTexts}>
                                <Text style={styles.benefitTitle}>Temperature Control</Text>
                                <Text style={styles.benefitSub}>Keep food fresh for longer</Text>
                            </View>
                        </View>
                        <View style={styles.benefitItem}>
                            <Icon name="shield-check" size={24} color={COLORS.primary} />
                            <View style={styles.benefitTexts}>
                                <Text style={styles.benefitTitle}>Water Proof</Text>
                                <Text style={styles.benefitSub}>Protection from rain and dust</Text>
                            </View>
                        </View>
                        <View style={styles.benefitItem}>
                            <Icon name="star" size={24} color={COLORS.primary} />
                            <View style={styles.benefitTexts}>
                                <Text style={styles.benefitTitle}>Professional Look</Text>
                                <Text style={styles.benefitSub}>Earn more with better ratings</Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
                    <View style={styles.priceContainer}>
                        <Text style={styles.priceLabel}>Kit Price</Text>
                        <Text style={styles.priceValue}>₹499</Text>
                    </View>
                    <TouchableOpacity
                        style={[styles.purchaseButton, loading && styles.buttonDisabled]}
                        onPress={handlePurchase}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#FFF" size="small" />
                        ) : (
                            <Text style={styles.purchaseButtonText}>Confirm Purchase</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
};

export default DeliveryBagPurchase;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    content: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginLeft: 12,
    },
    mainContent: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 30,
        paddingTop: 40,
    },
    imageContainer: {
        width: 200,
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
    },
    iconCircle: {
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: '#F3E8F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    badge: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: '#EF4444',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#111827',
        textAlign: 'center',
        marginBottom: 12,
    },
    description: {
        fontSize: 15,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 40,
    },
    benefitCard: {
        width: '100%',
        backgroundColor: '#F9FAFB',
        borderRadius: 24,
        padding: 24,
        gap: 20,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    benefitTexts: {
        marginLeft: 16,
    },
    benefitTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1F2937',
    },
    benefitSub: {
        fontSize: 13,
        color: '#6B7280',
    },
    footer: {
        paddingHorizontal: 24,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    priceContainer: {
        flex: 1,
    },
    priceLabel: {
        fontSize: 13,
        color: '#6B7280',
        fontWeight: '600',
    },
    priceValue: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.primary,
    },
    purchaseButton: {
        backgroundColor: COLORS.primary,
        flex: 2,
        height: 56,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonDisabled: {
        backgroundColor: '#D1D5DB',
        shadowOpacity: 0,
        elevation: 0,
    },
    purchaseButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '800',
    },
});
