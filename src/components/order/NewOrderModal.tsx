import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Easing,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../themes/theme';
import { AcceptOrderButton, RejectOrderButton } from './order.action';
import { parseToDecimal } from '../../utils/utils';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');
const maxWidth = Math.min(screenWidth * 0.95, 420);

interface NewOrderModalProps {
    visible: boolean;
    orders: any[];
    onDismiss: () => void;
}

const NewOrderModal: React.FC<NewOrderModalProps> = ({
    visible,
    orders,
    onDismiss,
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const slideAnim = useRef(new Animated.Value(screenHeight)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const contentTranslateX = useRef(new Animated.Value(0)).current;
    const pulseScale = useRef(new Animated.Value(1)).current;

    const currentOrder = orders[currentIndex];

    useEffect(() => {
        if (visible && orders.length > 0) {
            // Entry Animation
            Animated.parallel([
                Animated.spring(slideAnim, {
                    toValue: 0,
                    useNativeDriver: true,
                    tension: 50,
                    friction: 8,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                })
            ]).start();

            // Pulse Animation for the Accept button
            const pulse = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseScale, {
                        toValue: 1.05,
                        duration: 800,
                        useNativeDriver: true,
                        easing: Easing.inOut(Easing.ease),
                    }),
                    Animated.timing(pulseScale, {
                        toValue: 1,
                        duration: 800,
                        useNativeDriver: true,
                        easing: Easing.inOut(Easing.ease),
                    }),
                ])
            );
            pulse.start();
            return () => pulse.stop();
        } else if (!visible) {
            slideAnim.setValue(screenHeight);
            fadeAnim.setValue(0);
        }
    }, [visible, orders.length]);

    // Handle index reset if orders list changes significantly
    useEffect(() => {
        if (currentIndex >= orders.length && orders.length > 0) {
            setCurrentIndex(orders.length - 1);
        }
    }, [orders.length]);

    const animateTransition = (direction: 'left' | 'right') => {
        const toValue = direction === 'left' ? -screenWidth : screenWidth;
        
        Animated.sequence([
            Animated.timing(contentTranslateX, {
                toValue,
                duration: 200,
                useNativeDriver: true,
                easing: Easing.in(Easing.ease),
            }),
            Animated.timing(contentTranslateX, {
                toValue: -toValue,
                duration: 0,
                useNativeDriver: true,
            }),
            Animated.timing(contentTranslateX, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
                easing: Easing.out(Easing.ease),
            })
        ]).start();
    };

    const handleNext = () => {
        if (currentIndex < orders.length - 1) {
            animateTransition('left');
            setTimeout(() => setCurrentIndex(currentIndex + 1), 200);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            animateTransition('right');
            setTimeout(() => setCurrentIndex(currentIndex - 1), 200);
        }
    };

    if (!visible || orders.length === 0 || !currentOrder) {
        return null;
    }

    const order = currentOrder.order;
    const orderId = order?.orderNumber?.split('-').pop() || 'N/A';
    const earnings = "₹" + parseToDecimal(currentOrder.partnerPayout || order?.deliveryPayout?.totalPay || order?.deliveryFee).toFixed(2);
    const vendor = order?.orderVendorAssignments?.vendor;
    const itemCount = order?.items?.length || 0;

    return (
        <Modal transparent visible={visible} animationType="none" statusBarTranslucent>
            <View style={styles.overlay}>
                <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]}>
                    <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={onDismiss} />
                </Animated.View>

                <Animated.View
                    style={[
                        styles.modalWrapper,
                        { transform: [{ translateY: slideAnim }] }
                    ]}
                >
                    <View style={styles.modalContent}>
                        {/* Close Button */}
                        <TouchableOpacity style={styles.closeButton} onPress={onDismiss} activeOpacity={0.7}>
                            <Icon name="close" size={24} color="#64748B" />
                        </TouchableOpacity>

                        {/* Drag Handle */}
                        <View style={styles.handleContainer}>
                            <View style={styles.handle} />
                        </View>

                        {/* Top Badge & Counter */}
                        <View style={styles.topHeader}>
                            <View style={styles.orderBadge}>
                                <Text style={styles.orderBadgeText}>LIVE BROADCAST</Text>
                            </View>
                            <View style={styles.pagination}>
                                <TouchableOpacity 
                                    onPress={handlePrev} 
                                    disabled={currentIndex === 0}
                                    style={[styles.navBtn, currentIndex === 0 && styles.navBtnDisabled]}
                                >
                                    <Icon name="chevron-left" size={24} color={currentIndex === 0 ? '#CBD5E1' : COLORS.textPrimary} />
                                </TouchableOpacity>
                                <Text style={styles.pageText}>{currentIndex + 1} / {orders.length}</Text>
                                <TouchableOpacity 
                                    onPress={handleNext} 
                                    disabled={currentIndex === orders.length - 1}
                                    style={[styles.navBtn, currentIndex === orders.length - 1 && styles.navBtnDisabled]}
                                >
                                    <Icon name="chevron-right" size={24} color={currentIndex === orders.length - 1 ? '#CBD5E1' : COLORS.textPrimary} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Animated Body */}
                        <Animated.View style={{ transform: [{ translateX: contentTranslateX }] }}>
                            <View style={styles.body}>
                                {/* Earnings Card */}
                                <View style={styles.earningsCard}>
                                    <Text style={styles.earningsValue}>{earnings}</Text>
                                    <Text style={styles.earningsLabel}>Estimate Payout</Text>
                                </View>

                                {/* Logistics Timeline */}
                                <View style={styles.logisticsSection}>
                                    <View style={styles.timeline}>
                                        <View style={[styles.timelineDot, { backgroundColor: COLORS.primary }]} />
                                        <View style={styles.timelineLine} />
                                        <View style={styles.timelineSquare} />
                                    </View>
                                    <View style={styles.addressList}>
                                        <View style={styles.addressItem}>
                                            <Text style={styles.pointLabel}>PICKUP</Text>
                                            <Text style={styles.pointTitle} numberOfLines={1}>{vendor?.shopName || 'Store'}</Text>
                                            <Text style={styles.pointSub} numberOfLines={1}>{vendor?.mainAddress || 'Location pending'}</Text>
                                        </View>
                                        <View style={styles.addressItem}>
                                            <Text style={styles.pointLabel}>DROP</Text>
                                            <Text style={styles.pointTitle} numberOfLines={1}>{order?.address?.receiverName || 'Customer'}</Text>
                                            <Text style={styles.pointSub} numberOfLines={1}>{order?.address?.mainAddress || 'Address pending'}</Text>
                                        </View>
                                    </View>
                                </View>

                                {/* Stats Grid */}
                                <View style={styles.statsGrid}>
                                    <View style={styles.statBox}>
                                        <Icon name="package-variant" size={20} color={COLORS.primary} />
                                        <Text style={styles.statVal}>{itemCount} Items</Text>
                                    </View>
                                    <View style={styles.statBox}>
                                        <Icon name="map-marker-distance" size={20} color={COLORS.primary} />
                                        <Text style={styles.statVal}>3.2 km</Text>
                                    </View>
                                    <View style={styles.statBox}>
                                        <Icon name="pound" size={20} color={COLORS.primary} />
                                        <Text style={styles.statVal}>#{orderId}</Text>
                                    </View>
                                </View>
                            </View>
                        </Animated.View>

                        {/* Action Buttons */}
                        <View style={styles.footer}>
                            <View style={styles.footerBtn}>
                                <RejectOrderButton orderId={currentOrder.orderId} type="text" />
                            </View>
                            <View style={styles.footerBtnPrimary}>
                                <AcceptOrderButton orderId={currentOrder.orderId} type="text" />
                            </View>
                        </View>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
    },
    modalWrapper: {
        width: '100%',
        alignItems: 'center',
    },
    modalContent: {
        width: maxWidth,
        backgroundColor: '#fff',
        borderTopLeftRadius: 36,
        borderTopRightRadius: 36,
        paddingBottom: 40,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 20,
    },
    closeButton: {
        position: 'absolute',
        top: 12,
        right: 20,
        zIndex: 10,
        padding: 4,
    },
    handleContainer: {
        width: '100%',
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    handle: {
        width: 36,
        height: 4,
        backgroundColor: '#E2E8F0',
        borderRadius: 2,
    },
    topHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginTop: 8,
    },
    orderBadge: {
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
    },
    orderBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#64748B',
        letterSpacing: 1,
    },
    pagination: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 4,
    },
    navBtn: {
        padding: 4,
    },
    navBtnDisabled: {
        opacity: 0.3,
    },
    pageText: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginHorizontal: 12,
    },
    body: {
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    earningsCard: {
        backgroundColor: COLORS.secondary,
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        marginBottom: 24,
    },
    earningsValue: {
        fontSize: 48,
        fontWeight: '900',
        color: COLORS.primary,
        letterSpacing: -1,
    },
    earningsLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
        opacity: 0.7,
        marginTop: -4,
    },
    logisticsSection: {
        flexDirection: 'row',
        marginBottom: 24,
    },
    timeline: {
        width: 20,
        alignItems: 'center',
        paddingVertical: 6,
    },
    timelineDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    timelineLine: {
        width: 2,
        flex: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 6,
    },
    timelineSquare: {
        width: 10,
        height: 10,
        backgroundColor: COLORS.textPrimary,
        borderRadius: 3,
    },
    addressList: {
        flex: 1,
        marginLeft: 16,
        gap: 24,
    },
    addressItem: {
        gap: 4,
    },
    pointLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1,
    },
    pointTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    pointSub: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 18,
    },
    statsGrid: {
        flexDirection: 'row',
        backgroundColor: '#F8FAFC',
        borderRadius: 20,
        padding: 16,
        justifyContent: 'space-between',
    },
    statBox: {
        alignItems: 'center',
        flex: 1,
        gap: 4,
    },
    statVal: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    footer: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        marginTop: 32,
        gap: 12,
    },
    footerBtn: {
        flex: 1,
    },
    footerBtnPrimary: {
        flex: 2,
    },
    btnSecondary: {
        flex: 1,
        height: 60,
        backgroundColor: '#F1F5F9',
        borderRadius: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    btnSecondaryText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    btnPrimaryContainer: {
        flex: 2,
    },
    btnPrimary: {
        height: 60,
        backgroundColor: COLORS.primary,
        borderRadius: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    btnPrimaryText: {
        fontSize: 17,
        fontWeight: '800',
        color: '#fff',
    },
});

export default NewOrderModal;
