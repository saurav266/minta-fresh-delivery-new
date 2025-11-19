import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    StatusBar,
    Image,
    Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AppNavigation } from '../../types/type';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fafafa',
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(250, 250, 250, 0.8)',
        padding: 16,
        paddingBottom: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        flex: 1,
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#222222',
    },
    emptyView: {
        width: 40,
        height: 40,
    },
    content: {
        padding: 16,
        paddingBottom: 96,
    },
    profileSection: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
        marginBottom: 20,
    },
    profileImageContainer: {
        position: 'relative',
        marginRight: 16,
    },
    profileImage: {
        width: 96,
        height: 96,
        borderRadius: 48,
    },
    editButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#8719C6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 4,
    },
    profileStatus: {
        fontSize: 16,
        fontWeight: '500',
        color: '#059669',
    },
    section: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 8,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 72,
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    listItemTouchable: {
        flex: 1,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f9eae9',
        marginRight: 16,
    },
    icon: {
        color: '#8719C6',
        fontSize: 24,
    },
    itemInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#222222',
    },
    itemSubtitle: {
        fontSize: 14,
        color: '#888888',
        marginTop: 2,
    },
    chevron: {
        color: '#888888',
        fontSize: 24,
    },
    toggleContainer: {
        marginLeft: 16,
    },
    actionSection: {
        marginTop: 16,
        flexDirection: 'column',
        gap: 16,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        paddingHorizontal: 20,
        borderRadius: 24,
        backgroundColor: 'rgba(135, 25, 198, 0.1)',
    },
    actionButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#8719C6',
        marginLeft: 8,
    },
    logoutButton: {
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
    },
    logoutButtonText: {
        color: '#ef4444',
    },
});

const Account = ({navigation}: AppNavigation) => {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [darkModeEnabled, setDarkModeEnabled] = useState(false);

    const toggleNotifications = () => setNotificationsEnabled(!notificationsEnabled);
    const toggleDarkMode = () => setDarkModeEnabled(!darkModeEnabled);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="transparent" />
            <ScrollView contentContainerStyle={styles.content}>
                {/* Top App Bar */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.backButton}>
                        <Icon name="arrow-back" size={24} color="#222222" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Account</Text>
                    <View style={styles.emptyView} />
                </View>

                {/* Profile Header */}
                <View style={styles.profileSection}>
                    <View style={styles.profileImageContainer}>
                        <Image
                            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8WFdnKG4VN31XmFaYwWd60tg2Rna_RQlbOELN7e3f9ozvW0NmciPHDuXEnWQI_8dcYnXFpB5AEWMvFW-gL9xEZ6Eakgvicfr-DtRMmJMso-xCiMQy3cLN9mS7be0rY-4PZ7ZfuBeePw6r2aKYpTfPiT34Sxf09ZhAJNuCUMlvK5cnbOuUVkiDC8a8XX8w0DqpdvcHoS93MXiNoBY2BdEH897mLiNvRowIGyP2xYqZ1Mb3Urm_8e2XHEpXTv6QETkXDYkKBrXoCg' }}
                            style={styles.profileImage}
                        />
                        <TouchableOpacity style={styles.editButton}>
                            <Icon name="edit" size={18} color="#ffffff" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileName}>Alexandre Dumas</Text>
                        <Text style={styles.profileStatus}>Active Partner</Text>
                    </View>
                </View>

                {/* Personal Information Card */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Personal Information</Text>
                    <TouchableOpacity style={styles.listItemTouchable}>
                        <View style={styles.listItem}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <View style={styles.iconContainer}>
                                    <Icon name="person" style={styles.icon} />
                                </View>
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemTitle}>Full Name</Text>
                                    <Text style={styles.itemSubtitle} numberOfLines={2}>Alexandre Dumas</Text>
                                </View>
                            </View>
                            <Icon name="chevron-right" style={styles.chevron} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.listItemTouchable}>
                        <View style={styles.listItem}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <View style={styles.iconContainer}>
                                    <Icon name="phone" style={styles.icon} />
                                </View>
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemTitle}>Contact Number</Text>
                                    <Text style={styles.itemSubtitle} numberOfLines={2}>+1 123-456-7890</Text>
                                </View>
                            </View>
                            <Icon name="chevron-right" style={styles.chevron} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.listItemTouchable}>
                        <View style={styles.listItem}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <View style={styles.iconContainer}>
                                    <Icon name="mail" style={styles.icon} />
                                </View>
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemTitle}>Email Address</Text>
                                    <Text style={styles.itemSubtitle} numberOfLines={2}>a.dumas@example.com</Text>
                                </View>
                            </View>
                            <Icon name="chevron-right" style={styles.chevron} />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Vehicle Information Card */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Vehicle Information</Text>
                    <TouchableOpacity style={styles.listItemTouchable}>
                        <View style={styles.listItem}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <View style={styles.iconContainer}>
                                    <Icon name="two-wheeler" style={styles.icon} />
                                </View>
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemTitle}>Vehicle Type</Text>
                                    <Text style={styles.itemSubtitle} numberOfLines={2}>Scooter</Text>
                                </View>
                            </View>
                            <Icon name="chevron-right" style={styles.chevron} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.listItemTouchable}>
                        <View style={styles.listItem}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <View style={styles.iconContainer}>
                                    <Icon name="pin" style={styles.icon} />
                                </View>
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemTitle}>Registration Number</Text>
                                    <Text style={styles.itemSubtitle} numberOfLines={2}>MH 12 AB 3456</Text>
                                </View>
                            </View>
                            <Icon name="chevron-right" style={styles.chevron} />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* App Settings Card */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>App Settings</Text>
                    <View style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                            <View style={styles.iconContainer}>
                                <Icon name="notifications" style={styles.icon} />
                            </View>
                            <View style={styles.itemInfo}>
                                <Text style={styles.itemTitle}>Notification Preferences</Text>
                            </View>
                        </View>
                        <View style={styles.toggleContainer}>
                            <Switch
                                value={notificationsEnabled}
                                onValueChange={toggleNotifications}
                                trackColor={{ false: '#d1d5db', true: '#8719C6' }}
                                thumbColor="#ffffff"
                            />
                        </View>
                    </View>
                    <View style={styles.listItem}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                            <View style={styles.iconContainer}>
                                <Icon name="dark-mode" style={styles.icon} />
                            </View>
                            <View style={styles.itemInfo}>
                                <Text style={styles.itemTitle}>Dark Mode</Text>
                            </View>
                        </View>
                        <View style={styles.toggleContainer}>
                            <Switch
                                value={darkModeEnabled}
                                onValueChange={toggleDarkMode}
                                trackColor={{ false: '#d1d5db', true: '#8719C6' }}
                                thumbColor="#ffffff"
                            />
                        </View>
                    </View>
                </View>

                {/* Support & Legal Card */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Support & Legal</Text>
                    <TouchableOpacity style={styles.listItemTouchable}>
                        <View style={styles.listItem}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <View style={styles.iconContainer}>
                                    <Icon name="help" style={styles.icon} />
                                </View>
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemTitle}>Help & FAQ</Text>
                                </View>
                            </View>
                            <Icon name="chevron-right" style={styles.chevron} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.listItemTouchable}>
                        <View style={styles.listItem}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <View style={styles.iconContainer}>
                                    <Icon name="support-agent" style={styles.icon} />
                                </View>
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemTitle}>Contact Support</Text>
                                </View>
                            </View>
                            <Icon name="chevron-right" style={styles.chevron} />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Account Actions */}
                <View style={styles.actionSection}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Icon name="lock" size={20} color="#8719C6" />
                        <Text style={styles.actionButtonText}>Change Password</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionButton, styles.logoutButton]}>
                        <Icon name="logout" size={20} color="#ef4444" />
                        <Text style={[styles.actionButtonText, styles.logoutButtonText]}>Logout</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default Account;