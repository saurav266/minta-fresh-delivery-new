import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
    View,
    Text,
    TextInput,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Image,
    Animated,
    KeyboardAvoidingView,
    Platform,
    Linking,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
// Inline LinearGradient Fallback for Delivery App
const LinearGradient = ({ colors, style, children, ...props }: any) => {
    const bgColor = Array.isArray(colors) && colors.length > 0 ? colors[0] : COLORS.primary;
    return (
        <View style={[{ backgroundColor: bgColor }, style]} {...props}>
            {children}
        </View>
    );
};
import { useRoute } from '@react-navigation/native';
import { COLORS } from '../../themes/theme';
import {
    useInitDeliverySupportChatSession,
    useDeliverySupportChatHistory,
    useSendDeliverySupportChatMessage,
    useResolveDeliverySupportChatSession,
} from '../../api/hooks/useSupportChat';

// --- Delivery Partner Support Option Interfaces ---
interface DeliverySubOption {
    id: string;
    title: string;
    description: string;
    icon: string;
    actionType?:
        | 'address_issue'
        | 'kitchen_wait'
        | 'order_damaged'
        | 'customer_unreachable'
        | 'payout_inquiry'
        | 'gig_penalty'
        | 'vehicle_breakdown'
        | 'general_info';
}

interface DeliveryPrimaryCategory {
    id: string;
    title: string;
    icon: string;
    badge?: string;
    description: string;
    subOptions: DeliverySubOption[];
}

// --- Chat Message Interface ---
interface UIChatMessage {
    id: string;
    sender: 'ai' | 'user';
    text?: string;
    timestamp: string;
    cardType?: string;
    data?: any;
}

const DeliveryAISupportAssistantScreen = ({ navigation }: any) => {
    const route = useRoute<any>();
    const { orderId } = route?.params || {};

    // --- Database Delivery Support Chat Hooks ---
    const initChatMutation = useInitDeliverySupportChatSession();
    const sendChatMutation = useSendDeliverySupportChatMessage();
    const resolveChatMutation = useResolveDeliverySupportChatSession();
    const { data: dbChatSession, isLoading: isLoadingChat } = useDeliverySupportChatHistory(orderId);

    // Local UI states
    const [messageInput, setMessageInput] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<DeliveryPrimaryCategory | null>(null);
    const [isTyping, setIsTyping] = useState(false);
    const scrollViewRef = useRef<ScrollView>(null);

    // Initialize Delivery DB Chat Session on mount if needed
    useEffect(() => {
        if (!dbChatSession && !initChatMutation.isPending) {
            initChatMutation.mutate({ orderId: orderId ? orderId.toString() : undefined });
        }
    }, [orderId]);

    const getCurrentTime = (dateStr?: string) => {
        const d = dateStr ? new Date(dateStr) : new Date();
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Synced escalation attempt counter from PostgreSQL DB
    const escalationAttempts = dbChatSession?.escalationCount || 0;

    // --- Delivery Partner Categories & Options Data ---
    const deliveryCategories: DeliveryPrimaryCategory[] = useMemo(() => [
        {
            id: 'active_delivery',
            title: 'Active Delivery & Pickup',
            icon: 'navigation',
            badge: 'On Duty',
            description: 'Address, customer call, kitchen wait time',
            subOptions: [
                {
                    id: 'customer_unreachable_opt',
                    title: 'Customer unreachable or incorrect address',
                    description: 'Send location ping or request call help',
                    icon: 'phone-missed',
                    actionType: 'customer_unreachable',
                },
                {
                    id: 'kitchen_wait_opt',
                    title: 'Restaurant preparation delay / Long wait',
                    description: 'Report long wait for wait-time compensation',
                    icon: 'timer',
                    actionType: 'kitchen_wait',
                },
                {
                    id: 'order_damaged_opt',
                    title: 'Food spilled / damaged during transit',
                    description: 'Report item damage for replacement',
                    icon: 'report-problem',
                    actionType: 'order_damaged',
                },
            ],
        },
        {
            id: 'payouts_gigs',
            title: 'Payouts, Earnings & Gigs',
            icon: 'account-balance-wallet',
            badge: 'Weekly Cycle',
            description: 'Settlement date, gig slots & tips',
            subOptions: [
                {
                    id: 'payout_inquiry_opt',
                    title: 'Where is my weekly payout transfer?',
                    description: 'Check bank settlement status & reference ID',
                    icon: 'currency-rupee',
                    actionType: 'payout_inquiry',
                },
                {
                    id: 'gig_penalty_opt',
                    title: 'Gig slot booking / Penalty inquiry',
                    description: 'Check slot attendance policies & deductions',
                    icon: 'event-seat',
                    actionType: 'gig_penalty',
                },
                {
                    id: 'tips_incentives_opt',
                    title: 'Customer tip or surge bonus missing',
                    description: 'Verify trip incentive calculations',
                    icon: 'stars',
                    actionType: 'general_info',
                },
            ],
        },
        {
            id: 'vehicle_duty',
            title: 'Vehicle & Emergency Assistance',
            icon: 'two-wheeler',
            description: 'Vehicle breakdown, accident SOS, duty shift',
            subOptions: [
                {
                    id: 'vehicle_breakdown_opt',
                    title: 'Vehicle breakdown or roadside accident',
                    description: 'Emergency fleet support & order re-assignment',
                    icon: 'build-circle',
                    actionType: 'vehicle_breakdown',
                },
                {
                    id: 'shift_end_opt',
                    title: 'Unable to go offline / end shift',
                    description: 'Check active order status before ending duty',
                    icon: 'do-not-disturb-on',
                    actionType: 'general_info',
                },
            ],
        },
        {
            id: 'documents_account',
            title: 'Documents & Delivery Gear',
            icon: 'verified-user',
            description: 'DL/RC updates, delivery bag & uniform',
            subOptions: [
                {
                    id: 'doc_update_opt',
                    title: 'Update Driving License or RC book',
                    description: 'Submit updated documents for verification',
                    icon: 'description',
                    actionType: 'general_info',
                },
                {
                    id: 'bag_uniform_opt',
                    title: 'Delivery Bag or T-Shirt replacement',
                    description: 'Inquire about gear purchase & pick up',
                    icon: 'shopping-bag',
                    actionType: 'general_info',
                },
            ],
        },
    ], []);

    // Format DB messages into UI format
    const uiMessages: UIChatMessage[] = useMemo(() => {
        if (!dbChatSession?.messages || dbChatSession.messages.length === 0) {
            return [
                {
                    id: 'msg_welcome',
                    sender: 'ai',
                    text: `Hello! 👋 I'm **MintaBot**, your 24/7 Delivery Partner Support Assistant.\n\nHow can I help you on your delivery route today?`,
                    timestamp: getCurrentTime(),
                },
                {
                    id: 'msg_categories',
                    sender: 'ai',
                    text: 'Please select a delivery support category below:',
                    timestamp: getCurrentTime(),
                    cardType: 'category_grid',
                },
            ];
        }

        return dbChatSession.messages.map(m => ({
            id: m.id,
            sender: m.senderType === 'USER' || m.senderType === 'DELIVERY_PARTNER' ? 'user' : 'ai',
            text: m.messageText,
            timestamp: getCurrentTime(m.createdAt),
            cardType: m.cardType || undefined,
            data: m.cardData,
        }));
    }, [dbChatSession]);

    useEffect(() => {
        setTimeout(() => {
            scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 200);
    }, [uiMessages, isTyping]);

    // Animated Typing Indicator Component
    const TypingIndicator = () => {
        const dot1 = useRef(new Animated.Value(0)).current;
        const dot2 = useRef(new Animated.Value(0)).current;
        const dot3 = useRef(new Animated.Value(0)).current;

        useEffect(() => {
            const createAnimation = (animatedValue: Animated.Value, delay: number) => {
                return Animated.loop(
                    Animated.sequence([
                        Animated.delay(delay),
                        Animated.timing(animatedValue, {
                            toValue: -8,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(animatedValue, {
                            toValue: 0,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                    ])
                );
            };

            Animated.parallel([
                createAnimation(dot1, 100),
                createAnimation(dot2, 300),
                createAnimation(dot3, 500),
            ]).start();
        }, []);

        return (
            <View style={styles.typingContainer}>
                <Animated.View style={[styles.typingDot, { transform: [{ translateY: dot1 }] }]} />
                <Animated.View style={[styles.typingDot, { transform: [{ translateY: dot2 }] }]} />
                <Animated.View style={[styles.typingDot, { transform: [{ translateY: dot3 }] }]} />
            </View>
        );
    };

    // Send Message via API
    const sendMessageToDb = (text: string, cardType?: string, cardData?: any) => {
        if (!dbChatSession?.sessionId) return;
        setIsTyping(true);
        sendChatMutation.mutate(
            {
                sessionId: dbChatSession.sessionId,
                messageText: text,
                cardType,
                cardData,
            },
            {
                onSettled: () => setIsTyping(false),
            }
        );
    };

    // Option Handlers
    const handleCategorySelect = (category: DeliveryPrimaryCategory) => {
        setSelectedCategory(category);
        sendMessageToDb(category.title, 'sub_options', category.subOptions);
    };

    const handleSubOptionSelect = (subOption: DeliverySubOption) => {
        sendMessageToDb(subOption.title, subOption.actionType, subOption);
    };

    const handleUnresolvedIssue = () => {
        sendMessageToDb("No, this didn't resolve my delivery issue 😞");
    };

    // Call Delivery Fleet Support
    const handleCallDeliverySupport = () => {
        const phoneNumber = 'tel:18009998888';
        Linking.canOpenURL(phoneNumber)
            .then(supported => {
                if (supported) {
                    Linking.openURL(phoneNumber);
                } else {
                    Alert.alert('Delivery Support', 'Helpline Number: +91 1800-999-8888');
                }
            })
            .catch(() => {
                Alert.alert('Delivery Support', 'Helpline: +91 1800-999-8888');
            });
    };

    // Send Free Text Message
    const handleSendMessage = () => {
        if (!messageInput.trim()) return;
        const text = messageInput.trim();
        setMessageInput('');
        sendMessageToDb(text);
    };

    // Reset Session
    const handleResetChat = () => {
        if (dbChatSession?.sessionId) {
            resolveChatMutation.mutate({ sessionId: dbChatSession.sessionId });
        }
        initChatMutation.mutate({ orderId: orderId ? orderId.toString() : undefined });
    };

    if (isLoadingChat) {
        return (
            <SafeAreaView style={styles.loadingContainer} edges={['top']}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Connecting to Delivery Support DB...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.headerButton}>
                        <Icon name="arrow-back" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>

                    <LinearGradient
                        colors={['#8719C6', '#b58ff0']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradientTextWrapper}>
                        <Text style={styles.headerTitle}>Rider Support AI 🤖</Text>
                    </LinearGradient>

                    <TouchableOpacity onPress={handleResetChat} style={styles.headerButton}>
                        <Icon name="refresh" size={22} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                </View>

                {/* Subtitle & DB Synced Attempt Counter */}
                <View style={styles.headerSubtitleRow}>
                    <Text style={styles.headerSubtitle}>
                        Delivery Partner Support • Fleet Helpline
                    </Text>
                    {escalationAttempts > 0 && (
                        <View style={styles.attemptBadge}>
                            <Text style={styles.attemptBadgeText}>
                                Attempts: {escalationAttempts}/5
                            </Text>
                        </View>
                    )}
                </View>
                <View style={styles.headerDivider} />
            </View>

            {/* Chat Area */}
            <ScrollView
                ref={scrollViewRef}
                style={styles.chatArea}
                contentContainerStyle={styles.chatContent}
                showsVerticalScrollIndicator={false}>

                {uiMessages.map((msg, index) => (
                    <View key={msg.id || index}>
                        {/* Message Bubble */}
                        <View style={msg.sender === 'user' ? styles.messageRowUser : styles.messageRow}>
                            {msg.sender === 'ai' && (
                                <Image
                                    source={{
                                        uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                                    }}
                                    style={styles.avatar}
                                />
                            )}

                            <View style={msg.sender === 'user' ? styles.messageContainerUser : styles.messageContainer}>
                                {msg.sender === 'ai' ? (
                                    <LinearGradient
                                        colors={['#ffffff', '#f8f4ff']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={styles.aiBubble}>
                                        <Text style={styles.aiMessageText}>{msg.text}</Text>
                                        <Text style={styles.timestampText}>{msg.timestamp}</Text>
                                    </LinearGradient>
                                ) : (
                                    <LinearGradient
                                        colors={['#8719C6', '#b58ff0']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={styles.userBubble}>
                                        <Text style={styles.userMessageText}>{msg.text}</Text>
                                        <Icon name="done-all" size={16} color={COLORS.white} />
                                    </LinearGradient>
                                )}
                            </View>
                        </View>

                        {/* Interactive Cards */}

                        {/* 1. Category Grid */}
                        {msg.cardType === 'category_grid' && (
                            <View style={styles.cardContainer}>
                                <Text style={styles.sectionHeaderTitle}>Select delivery support topic:</Text>
                                <View style={styles.categoriesGrid}>
                                    {deliveryCategories.map(cat => (
                                        <TouchableOpacity
                                            key={cat.id}
                                            style={styles.categoryCard}
                                            onPress={() => handleCategorySelect(cat)}
                                            activeOpacity={0.7}>
                                            <View style={styles.categoryCardTop}>
                                                <View style={styles.categoryIconBox}>
                                                    <Icon name={cat.icon} size={22} color={COLORS.primary} />
                                                </View>
                                                {cat.badge && (
                                                    <View style={styles.categoryBadge}>
                                                        <Text style={styles.categoryBadgeText}>{cat.badge}</Text>
                                                    </View>
                                                )}
                                            </View>
                                            <Text style={styles.categoryTitle}>{cat.title}</Text>
                                            <Text style={styles.categoryDesc} numberOfLines={2}>
                                                {cat.description}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        )}

                        {/* 2. Sub Options List */}
                        {msg.cardType === 'sub_options' && msg.data && (
                            <View style={styles.cardContainer}>
                                {msg.data.map((sub: DeliverySubOption) => (
                                    <TouchableOpacity
                                        key={sub.id}
                                        style={styles.subOptionCard}
                                        onPress={() => handleSubOptionSelect(sub)}
                                        activeOpacity={0.7}>
                                        <View style={styles.subOptionLeft}>
                                            <Icon name={sub.icon} size={22} color={COLORS.primary} />
                                            <View style={{ flex: 1 }}>
                                                <Text style={styles.subOptionTitle}>{sub.title}</Text>
                                                <Text style={styles.subOptionDesc}>{sub.description}</Text>
                                            </View>
                                        </View>
                                        <Icon name="chevron-right" size={22} color="#AAA" />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {/* 3. Customer Unreachable Card */}
                        {msg.cardType === 'customer_unreachable' && (
                            <View style={styles.cardContainer}>
                                <View style={styles.deliveryCardBox}>
                                    <View style={styles.cardHeaderRow}>
                                        <Icon name="phone-missed" size={24} color="#E65100" />
                                        <Text style={[styles.cardHeaderTitle, { color: '#E65100' }]}>Customer Call & Location Ping</Text>
                                    </View>
                                    <Text style={styles.cardBodyText}>
                                        We have initiated an automated IVR call ping to the customer's phone number. Please wait at the location for 5 minutes.
                                    </Text>
                                    <TouchableOpacity style={styles.deliveryActionBtn} onPress={() => Alert.alert('Location Ping Sent', 'IVR ping sent to customer!')}>
                                        <Text style={styles.deliveryActionBtnText}>Trigger IVR Call to Customer</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.unresolvedLinkBtn} onPress={handleUnresolvedIssue}>
                                        <Text style={styles.unresolvedLinkText}>Customer still unreachable / Need help</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        {/* 4. Kitchen Wait Time Card */}
                        {msg.cardType === 'kitchen_wait' && (
                            <View style={styles.cardContainer}>
                                <View style={styles.deliveryCardBox}>
                                    <View style={styles.cardHeaderRow}>
                                        <Icon name="timer" size={24} color={COLORS.primary} />
                                        <Text style={styles.cardHeaderTitle}>Kitchen Wait Time Logging</Text>
                                    </View>
                                    <Text style={styles.cardBodyText}>
                                        Your arrival time at the restaurant is logged. Wait time exceeding 10 minutes qualifies for automatic wait-time pay bonus.
                                    </Text>
                                    <TouchableOpacity style={styles.deliveryActionBtn} onPress={() => Alert.alert('Wait Time Logged', 'Wait time tracked!')}>
                                        <Text style={styles.deliveryActionBtnText}>Log Current Wait Time (+10 Mins)</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        {/* 5. Vehicle Breakdown Emergency Card */}
                        {msg.cardType === 'vehicle_breakdown' && (
                            <View style={styles.cardContainer}>
                                <View style={styles.deliveryCardBox}>
                                    <View style={styles.cardHeaderRow}>
                                        <Icon name="build-circle" size={24} color="#D32F2F" />
                                        <Text style={[styles.cardHeaderTitle, { color: '#D32F2F' }]}>Roadside Breakdown Emergency</Text>
                                    </View>
                                    <Text style={styles.cardBodyText}>
                                        Order re-assignment alert has been raised. Fleet operations will dispatch a backup rider to take over the order delivery.
                                    </Text>
                                    <TouchableOpacity style={styles.deliveryDangerBtn} onPress={handleUnresolvedIssue}>
                                        <Text style={styles.deliveryDangerBtnText}>Request Emergency Order Transfer</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        {/* 6. Attempt-Locked Fleet Support Call Card (Unlocked on 5th Attempt in DB) */}
                        {msg.cardType === 'call_support' && (
                            <View style={styles.cardContainer}>
                                <LinearGradient
                                    colors={['#8719C6', '#5B1186']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.callSupportCard}>
                                    <View style={styles.callCardHeader}>
                                        <View style={styles.callIconCircle}>
                                            <Icon name="headset-mic" size={28} color="#8719C6" />
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.callCardTitle}>Rider Fleet Support Unlocked</Text>
                                            <Text style={styles.callCardSub}>
                                                You tried {escalationAttempts} times. Direct hotline is ready.
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={styles.callInfoBox}>
                                        <Icon name="phone-in-talk" size={20} color="#FFD700" />
                                        <Text style={styles.callInfoText}>Fleet Line: +91 1800-999-8888 (24/7 Desk)</Text>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.makeCallBtn}
                                        onPress={handleCallDeliverySupport}
                                        activeOpacity={0.8}>
                                        <Icon name="call" size={22} color={COLORS.white} />
                                        <Text style={styles.makeCallBtnText}>Call Delivery Fleet Support Now</Text>
                                    </TouchableOpacity>
                                </LinearGradient>
                            </View>
                        )}
                    </View>
                ))}

                {/* Animated Typing Indicator */}
                {isTyping && (
                    <View style={styles.messageRow}>
                        <Image
                            source={{
                                uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                            }}
                            style={styles.avatar}
                        />
                        <View style={styles.messageContainer}>
                            <View style={styles.aiBubbleTyping}>
                                <TypingIndicator />
                            </View>
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Input Footer */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
                <View style={styles.footer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.quickRepliesContainer}
                        contentContainerStyle={styles.quickRepliesContent}>
                        {deliveryCategories.map(cat => (
                            <TouchableOpacity
                                key={cat.id}
                                style={styles.quickReplyChip}
                                onPress={() => handleCategorySelect(cat)}>
                                <Text style={styles.quickReplyText}>{cat.title}</Text>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity style={styles.quickReplyChip} onPress={handleUnresolvedIssue}>
                            <Text style={styles.quickReplyText}>📞 Fleet Support</Text>
                        </TouchableOpacity>
                    </ScrollView>

                    <View style={styles.inputBar}>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.textInput}
                                placeholder="Type your delivery issue or question..."
                                placeholderTextColor="#888"
                                value={messageInput}
                                onChangeText={setMessageInput}
                                onSubmitEditing={handleSendMessage}
                            />
                        </View>

                        <LinearGradient
                            colors={['#8719C6', '#b58ff0']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.sendButton}>
                            <TouchableOpacity style={styles.sendButtonInner} onPress={handleSendMessage}>
                                <Icon name="send" size={20} color={COLORS.white} />
                            </TouchableOpacity>
                        </LinearGradient>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    loadingText: {
        marginTop: 12,
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },
    header: {
        backgroundColor: COLORS.white,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 4,
    },
    headerButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
    },
    gradientTextWrapper: {
        flex: 1,
        marginHorizontal: 8,
        borderRadius: 8,
        paddingVertical: 6,
        paddingHorizontal: 12,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: COLORS.white,
    },
    headerSubtitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingBottom: 8,
    },
    headerSubtitle: {
        fontSize: 12,
        fontWeight: '500',
        color: '#666',
    },
    attemptBadge: {
        backgroundColor: '#FFE0B2',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
    },
    attemptBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#E65100',
    },
    headerDivider: {
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    chatArea: {
        flex: 1,
    },
    chatContent: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 24,
    },
    messageRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 10,
        marginBottom: 14,
    },
    messageRowUser: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        gap: 10,
        marginBottom: 14,
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    messageContainer: {
        flex: 1,
        alignItems: 'flex-start',
    },
    messageContainerUser: {
        flex: 1,
        alignItems: 'flex-end',
    },
    aiBubble: {
        maxWidth: '85%',
        borderRadius: 16,
        borderBottomLeftRadius: 0,
        paddingHorizontal: 14,
        paddingVertical: 10,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
    },
    aiBubbleTyping: {
        borderRadius: 16,
        borderBottomLeftRadius: 0,
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
    },
    aiMessageText: {
        fontSize: 14,
        fontWeight: '400',
        color: COLORS.textPrimary,
        lineHeight: 20,
    },
    timestampText: {
        fontSize: 10,
        color: '#888',
        marginTop: 4,
        alignSelf: 'flex-end',
    },
    userBubble: {
        maxWidth: '85%',
        borderRadius: 16,
        borderBottomRightRadius: 0,
        paddingHorizontal: 14,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        elevation: 2,
    },
    userMessageText: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.white,
        lineHeight: 20,
    },
    typingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    typingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
    },
    cardContainer: {
        marginBottom: 16,
        marginLeft: 42,
    },
    sectionHeaderTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    categoryCard: {
        width: '48%',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        elevation: 2,
    },
    categoryCardTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    categoryIconBox: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F3E5F5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    categoryBadge: {
        backgroundColor: '#FFF3E0',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 8,
    },
    categoryBadgeText: {
        fontSize: 9,
        fontWeight: '800',
        color: '#E65100',
    },
    categoryTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    categoryDesc: {
        fontSize: 11,
        color: '#777',
        lineHeight: 14,
    },
    subOptionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#EAEAEA',
    },
    subOptionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    subOptionTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    subOptionDesc: {
        fontSize: 11,
        color: '#777',
    },
    deliveryCardBox: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    cardHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    cardHeaderTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    cardBodyText: {
        fontSize: 12,
        color: '#555',
        lineHeight: 18,
        marginBottom: 12,
    },
    deliveryActionBtn: {
        backgroundColor: COLORS.primary,
        borderRadius: 8,
        paddingVertical: 10,
        alignItems: 'center',
    },
    deliveryActionBtnText: {
        fontSize: 13,
        fontWeight: '800',
        color: COLORS.white,
    },
    deliveryDangerBtn: {
        backgroundColor: '#D32F2F',
        borderRadius: 8,
        paddingVertical: 10,
        alignItems: 'center',
    },
    deliveryDangerBtnText: {
        fontSize: 13,
        fontWeight: '800',
        color: COLORS.white,
    },
    unresolvedLinkBtn: {
        paddingVertical: 8,
        alignItems: 'center',
        marginTop: 6,
    },
    unresolvedLinkText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#D32F2F',
        textDecorationLine: 'underline',
    },
    callSupportCard: {
        borderRadius: 16,
        padding: 16,
        elevation: 4,
    },
    callCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    callIconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    callCardTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: COLORS.white,
    },
    callCardSub: {
        fontSize: 11,
        color: '#E0BBE4',
        marginTop: 2,
    },
    callInfoBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        marginBottom: 14,
    },
    callInfoText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.white,
    },
    makeCallBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#4CAF50',
        paddingVertical: 12,
        borderRadius: 25,
    },
    makeCallBtnText: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.white,
    },
    footer: {
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        paddingTop: 6,
        paddingBottom: 12,
        paddingHorizontal: 16,
    },
    quickRepliesContainer: {
        marginBottom: 6,
    },
    quickRepliesContent: {
        gap: 8,
        paddingVertical: 4,
    },
    quickReplyChip: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: '#F3E5F5',
        borderWidth: 1,
        borderColor: '#E1BEE7',
    },
    quickReplyText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary,
    },
    inputBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    inputWrapper: {
        flex: 1,
        height: 44,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 22,
        paddingHorizontal: 14,
    },
    textInput: {
        flex: 1,
        fontSize: 14,
        color: COLORS.textPrimary,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
    },
    sendButtonInner: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default DeliveryAISupportAssistantScreen;
