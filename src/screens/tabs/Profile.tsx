import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    Switch,
    Dimensions,
    ScrollView,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { COLORS } from "../../themes/theme";

const { width: screenWidth } = Dimensions.get("window");
const maxWidth = Math.min(screenWidth, 480); // Match HTML max-w-md

const ProfileScreen = () => {
    const insets = useSafeAreaInsets();

    const [isDarkMode, setIsDarkMode] = React.useState(false);

    return (
        <SafeAreaView
            style={[
                styles.safeArea,
                { backgroundColor: COLORS.background },
            ]}
        >
            {/* Top App Bar */}
            <View style={styles.header}>
                <View style={styles.leftIconPlaceholder} />
                <Text style={styles.headerTitle}>Profile</Text>
                <TouchableOpacity style={styles.iconButton}>
                    <MaterialIcons name="edit" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            <View style={styles.main}>
                <ScrollView
                    style={styles.scrollView}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Profile Header */}
                    <View style={styles.profileHeader}>
                        <Image
                            source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBNqoaUASbkgc-tqNJOWnGB5slWsspOVUk4_tnFurAtUm6vf0Qhen7bumCsEnCFiTjVD3-GpxoeiQCfvNvrdFhtw286fvPWYmlqXlPJvR5NG3ZNMDUDsPHkTSJkZfGoUWidQIYY0RAT5r9nIKk2OeMC14UMAFH8r4M5v3-C_OIfGyNKbnTgY4GHpDc5draCwaYSgdvFABRTX_m5cZNQgXXY0UO_kQDSZNTWg48TUxYbpexI96o8ooT9X6gvKlUs7U2AnNbsjyVpOti" }}
                            style={styles.profileImage}
                            resizeMode="cover"
                        />
                        <View style={styles.profileInfo}>
                            <Text style={styles.profileName}>Alex Maverick</Text>
                            <Text style={styles.profileId}>ID: DP123456</Text>
                        </View>
                    </View>

                    {/* Account Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Account</Text>
                        <View style={styles.card}>
                            <TouchableOpacity style={[styles.listItem, styles.borderBottom]}>
                                <View style={styles.iconContainer}>
                                    <MaterialIcons name="person" size={24} color={COLORS.primary} />
                                </View>
                                <Text style={styles.listItemText}>Personal Details</Text>
                                <MaterialIcons name="chevron-right" size={24} color={COLORS.muted} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.listItem, styles.borderBottom]}>
                                <View style={styles.iconContainer}>
                                    <MaterialIcons name="directions-car" size={24} color={COLORS.primary} />
                                </View>
                                <Text style={styles.listItemText}>Vehicle Information</Text>
                                <MaterialIcons name="chevron-right" size={24} color={COLORS.muted} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.listItem}>
                                <View style={styles.iconContainer}>
                                    <MaterialIcons name="description" size={24} color={COLORS.primary} />
                                </View>
                                <Text style={styles.listItemText}>Documents</Text>
                                <MaterialIcons name="chevron-right" size={24} color={COLORS.muted} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Settings Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Settings</Text>
                        <View style={styles.card}>
                            <TouchableOpacity style={[styles.listItem, styles.borderBottom]}>
                                <View style={styles.iconContainer}>
                                    <MaterialIcons name="notifications" size={24} color={COLORS.primary} />
                                </View>
                                <Text style={styles.listItemText}>Notification Preferences</Text>
                                <MaterialIcons name="chevron-right" size={24} color={COLORS.muted} />
                            </TouchableOpacity>
                            <View style={[styles.listItem, styles.borderBottom, { justifyContent: "space-between" }]}>
                                <View style={styles.row}>
                                    <View style={styles.iconContainer}>
                                        <MaterialIcons name="dark-mode" size={24} color={COLORS.primary} />
                                    </View>
                                    <Text style={styles.listItemText}>Dark Mode</Text>
                                </View>
                                <Switch
                                    value={isDarkMode}
                                    onValueChange={setIsDarkMode}
                                    trackColor={{ false: '#e5e7eb', true: COLORS.primary }}
                                    thumbColor={isDarkMode ? COLORS.white : COLORS.white}
                                    ios_backgroundColor="#e5e7eb"
                                    style={styles.switch}
                                />
                            </View>
                        </View>
                    </View>

                    {/* Support & Legal Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Support & Legal</Text>
                        <View style={styles.card}>
                            <TouchableOpacity style={[styles.listItem, styles.borderBottom]}>
                                <View style={styles.iconContainer}>
                                    <MaterialIcons name="help-outline" size={24} color={COLORS.primary} />
                                </View>
                                <Text style={styles.listItemText}>Help Center</Text>
                                <MaterialIcons name="chevron-right" size={24} color={COLORS.muted} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.listItem, styles.borderBottom]}>
                                <View style={styles.iconContainer}>
                                    <MaterialIcons name="gavel" size={24} color={COLORS.primary} />
                                </View>
                                <Text style={styles.listItemText}>Terms of Service</Text>
                                <MaterialIcons name="chevron-right" size={24} color={COLORS.muted} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.listItem}>
                                <View style={styles.iconContainer}>
                                    <MaterialIcons name="policy" size={24} color={COLORS.primary} />
                                </View>
                                <Text style={styles.listItemText}>Privacy Policy</Text>
                                <MaterialIcons name="chevron-right" size={24} color={COLORS.muted} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Log Out Button */}
                    <TouchableOpacity style={styles.logoutButton}>
                        <MaterialIcons name="logout" size={20} color="#ef4444" />
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

export default ProfileScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: 12,
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    leftIconPlaceholder: {
        width: 40,
        height: 40,
    },
    headerTitle: {
        flex: 1,
        textAlign: "center",
        fontSize: 20,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },
    iconButton: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
        backgroundColor: "transparent",
    },
    main: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 24,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 24,
    },
    profileHeader: {
        alignItems: "center",
        marginBottom: 32,
        gap: 16,
    },
    profileImage: {
        width: 112,
        height: 112,
        borderRadius: 56,
        backgroundColor: '#f3f4f6', // Fallback
    },
    profileInfo: {
        alignItems: "center",
    },
    profileName: {
        fontSize: 24,
        fontWeight: "700",
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    profileId: {
        fontSize: 16,
        color: COLORS.textSecondary,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: COLORS.textSecondary,
        textTransform: "uppercase",
        paddingHorizontal: 16,
        paddingBottom: 8,
        letterSpacing: 0.05,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
        overflow: "hidden",
    },
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        minHeight: 64,
        justifyContent: "space-between",
    },
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: 'rgba(135,25,198,0.1)',
        alignItems: "center",
        justifyContent: "center",
    },
    listItemText: {
        flex: 1,
        fontSize: 16,
        fontWeight: "500",
        color: COLORS.textPrimary,
        marginLeft: 16,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    switch: {
        transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: '#f3f4f6',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
        gap: 8,
        marginBottom: 32,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#ef4444",
    },
});