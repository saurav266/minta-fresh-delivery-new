import React, { useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    StatusBar,
    Image,
    Switch,
    Dimensions,
    RefreshControl,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AppNavigation } from '../../types/type';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryPartner } from '../../hooks/useDeliveryPartner';
import api from '../../api/api';

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = 280;

type Section = {
    title: string;
    items: {
        icon: string;
        label: string;
        value?: string;
        onPress?: () => void;
        params?: any;
        switch?: {
            value: boolean;
            onValueChange: (value: boolean) => void;
        };
    }[];
};

const Account = ({ navigation }: AppNavigation) => {
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
    const [darkModeEnabled, setDarkModeEnabled] = React.useState(false);
    const insets = useSafeAreaInsets();
    const scrollY = useRef(new Animated.Value(0)).current;
    const toggleNotifications = () => setNotificationsEnabled(prev => !prev);
    const toggleDarkMode = () => setDarkModeEnabled(prev => !prev);

    // Animations (unchanged)
    const headerTranslateY = scrollY.interpolate({
        inputRange: [0, HEADER_HEIGHT],
        outputRange: [0, -HEADER_HEIGHT / 2],
        extrapolate: 'clamp',
    });
    const headerScale = scrollY.interpolate({
        inputRange: [-100, 0],
        outputRange: [1.2, 1],
        extrapolate: 'clamp',
    });
    const profileOpacity = scrollY.interpolate({
        inputRange: [0, HEADER_HEIGHT / 2],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });
    const profileScale = scrollY.interpolate({
        inputRange: [-100, 0, HEADER_HEIGHT / 2],
        outputRange: [1.1, 1, 0.8],
        extrapolate: 'clamp',
    });

    // DATA-DRIVEN SECTIONS
    const sections: Section[] = [
        {
            title: 'Personal Info',
            items: [
                { icon: 'location-city', label: 'City Selection', onPress: () => navigation.navigate('CitySelection') },
                { icon: 'person-outline', label: 'Personal Details', onPress: () => navigation.navigate('PersonalDetails') },
                { icon: 'description', label: 'Documents', onPress: () => navigation.navigate('Documents') },
                { icon: 'directions-car', label: 'Vehicle Selection', onPress: () => navigation.navigate('VehicleSelection') },
                // { icon: 'home', label: 'Add Address', onPress: () => navigation.navigate('AddAddress') },
                { icon: 'home', label: 'Bank Details', onPress: () => navigation.navigate('BankDetails') },
            ],
        },
        // {
        //     title: 'Vehicle',
        //     items: [
        //         { icon: 'two-wheeler', label: 'Vehicle Type', value: 'Scooter' },
        //         { icon: 'pin', label: 'Registration', value: 'MH 12 AB 3456' },
        //     ],
        // },
        // {
        //     title: 'Preferences',
        //     items: [
        //         {
        //             icon: 'notifications',
        //             label: 'Notifications',
        //             switch: { value: notificationsEnabled, onValueChange: toggleNotifications },
        //         },
        //         {
        //             icon: 'dark-mode',
        //             label: 'Dark Mode',
        //             switch: { value: darkModeEnabled, onValueChange: toggleDarkMode },
        //         },
        //     ],
        // },
        {
            title: 'Support',
            items: [
                // { icon: 'gavel', label: 'Terms & Conditions', onPress: () => navigation.navigate('TermsAndConditions') },
                // { icon: 'privacy-tip', label: 'Privacy Policy', onPress: () => navigation.navigate('PrivacyPolicy') },
                { icon: 'gavel', label: 'Terms & Conditions', onPress: () => navigation.navigate('Docs', { type: 'TERMS_AND_CONDITIONS' }) },
                { icon: 'privacy-tip', label: 'Privacy Policy', onPress: () => navigation.navigate('Docs', { type: 'PRIVACY_POLICY' }) },

            ],

        },
    ];

    const renderItem = (item: Section['items'][number], index: number, sectionLength: number) => {
        const hasDivider = index < sectionLength - 1;
        const rowContent = (
            <View style={styles.row}>
                <View style={styles.rowIconBox}>
                    <Icon name={item.icon as any} size={22} color="#8719C6" />
                </View>
                <View style={styles.rowContent}>
                    <Text style={styles.rowLabel}>{item.label}</Text>
                    {item.value && <Text style={styles.rowValue}>{item.value}</Text>}
                </View>
                {item.switch ? (
                    <Switch
                        value={item.switch.value}
                        onValueChange={item.switch.onValueChange}
                        trackColor={{ false: '#D1D5DB', true: '#8719C6' }}
                        thumbColor="#ffffff"
                    />
                ) : (
                    <Icon name="chevron-right" size={20} color="#D1D5DB" />
                )}
            </View>
        );

        return (
            <React.Fragment key={item.label}>
                {item.onPress ? (
                    <TouchableOpacity onPress={item.onPress} activeOpacity={0.7}>
                        {rowContent}
                    </TouchableOpacity>
                ) : (
                    rowContent
                )}
                {hasDivider && <View style={styles.divider} />}
            </React.Fragment>
        );
    };

    const { deliveryId, logout } = useAuth();
    console.log({ deliveryId });
    const { data: currentDelivery, isLoading, isError, error, refetch } = useDeliveryPartner(deliveryId as string);

    console.log({ currentDelivery, isLoading, isError, error });

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.headerBackground,
                    {
                        height: HEADER_HEIGHT,
                        transform: [{ translateY: headerTranslateY }, { scale: headerScale }],
                    },
                ]}
            />
            <Animated.ScrollView
                contentContainerStyle={[
                    styles.scrollContainer,
                    { paddingTop: insets.top + 10 },
                ]}
                showsVerticalScrollIndicator={false}
                bounces={true}
                scrollEventThrottle={16}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                refreshControl={
                    <RefreshControl refreshing={isLoading} onRefresh={refetch} />
                }
            >
                {/* Top Navigation */}
                <View style={styles.topNav}>
                    {/* Removed back icon – empty placeholder keeps spacing */}
                    <View style={[styles.iconButton, { backgroundColor: 'transparent' }]} />
                    <Text style={styles.navTitle}>Profile</Text>
                    <View style={[styles.iconButton, { backgroundColor: 'transparent' }]} />
                </View>
                {/* Profile Section */}
                <Animated.View
                    style={[
                        styles.profileWrapper,
                        { opacity: profileOpacity, transform: [{ scale: profileScale }] },
                    ]}
                >
                    <View style={styles.imageContainer}>
                        <Image
                            source={{
                                uri: currentDelivery?.data.image?.url,
                            }}
                            style={styles.profileImage}
                        />
                        {/* <TouchableOpacity style={styles.editBadge}>
                            <Icon name="camera-alt" size={16} color="#8719C6" />
                        </TouchableOpacity> */}
                    </View>
                    <Text style={styles.userName}>{currentDelivery?.data.name}</Text>
                    <View style={[
                        styles.userStatusBadge,
                        currentDelivery?.data.status === "APPROVED" ? { backgroundColor: 'rgba(34, 197, 94, 0.8)' } : { backgroundColor: 'rgba(245, 158, 11, 0.8)' }
                    ]}>
                        {currentDelivery?.data.status === "APPROVED" ? (
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Icon name="check-circle" size={12} color="#ffffff" style={{ marginRight: 4 }} />
                                <Text style={styles.userStatusText}>Verified Partner</Text>
                            </View>
                        ) : (
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Icon name="schedule" size={12} color="#ffffff" style={{ marginRight: 4 }} />
                                <Text style={styles.userStatusText}>Pending Approval</Text>
                            </View>
                        )}
                    </View>
                </Animated.View>
                {/* Content Sheet – now fully data-driven */}
                <View style={styles.contentSheet}>
                    {sections.map((section, secIdx) => (
                        <React.Fragment key={section.title}>
                            <Text
                                style={[
                                    styles.sectionHeader,
                                    secIdx === 0 ? styles.firstSection : null,
                                ]}
                            >
                                {section.title}
                            </Text>
                            <View style={styles.cardGroup}>
                                {section.items.map((item, idx) =>
                                    renderItem(item, idx, section.items.length)
                                )}
                            </View>
                        </React.Fragment>
                    ))}
                    {/* Logout */}
                    <TouchableOpacity
                        style={styles.logoutRow}
                        onPress={async () => {
                            await api.post('/auth/vendor/logout');
                            await logout();
                            navigation.navigate('Login');
                        }}
                    >
                        <Icon name="logout" size={20} color="#ef4444" />
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>
                    <View style={{ height: 40 }} />
                </View>
            </Animated.ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    scrollContainer: { flexGrow: 1 },
    headerBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: '#8719C6',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        zIndex: 0,
    },
    topNav: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        marginBottom: 20,
        zIndex: 1,
    },
    navTitle: { fontSize: 18, fontWeight: '700', color: '#ffffff' },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileWrapper: { alignItems: 'center', marginBottom: 10, zIndex: 1 },
    imageContainer: {
        position: 'relative',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#ffffff',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
    },
    userName: { fontSize: 24, fontWeight: 'bold', color: '#ffffff', marginBottom: 4 },
    userStatusBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    userStatusText: {
        color: '#ffffff',
        fontWeight: '600',
        fontSize: 12,
        letterSpacing: 0.5,
    },
    contentSheet: {
        backgroundColor: '#F9FAFB',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingTop: 32,
        paddingHorizontal: 24,
        marginTop: 20,
        zIndex: 2,
    },
    sectionHeader: {
        fontSize: 13,
        fontWeight: '700',
        color: '#9CA3AF',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 12,
        marginTop: 24,
    },
    firstSection: { marginTop: 0 },
    cardGroup: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        paddingVertical: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    rowIconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#F3E8F9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    rowContent: { flex: 1 },
    rowLabel: { fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 2 },
    rowValue: { fontSize: 14, color: '#6B7280' },
    divider: { height: 1, backgroundColor: '#F3F4F6', marginLeft: 72 },
    logoutRow: {
        marginTop: 30,
        marginBottom: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FEF2F2',
        paddingVertical: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#FEE2E2',
    },
    logoutText: { color: '#ef4444', fontWeight: '700', marginLeft: 8, fontSize: 16 },
});

export default Account;