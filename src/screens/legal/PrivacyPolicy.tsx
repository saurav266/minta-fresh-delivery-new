import React, { useState } from "react";
import {
    NativeScrollEvent,
    NativeSyntheticEvent,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Linking,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../../themes/theme";
import { AppNavigation } from "../../types/type";

// --- Constants ---
const PRIMARY_COLOR = COLORS.primary;
const ACCENT_COLOR = COLORS.accent;
const BODY_TEXT = COLORS.textSecondary;
const BODY_TEXT_80 = "rgba(74, 74, 74, 0.8)";
const BODY_TEXT_60 = "rgba(74, 74, 74, 0.6)";
const BG_COLOR = "#F8F9FC";
const HARD_BLACK = "#1A1A1A";

// --- Helper Components ---

// 1. Formats text for Lists (handles "a) b)" AND "•" bullets)
const FormattedText = ({ text }: { text: string }) => {
    // Check for bullet points used in Privacy Policy
    const hasBullets = text.includes("•");
    // Check for sequential list used in Terms
    const hasSeqList = text.includes(" a) ") || text.includes(" b) ");

    if (hasBullets) {
        const parts = text.split("•");
        return (
            <View>
                {parts.map((part, index) => {
                    const cleanPart = part.trim();
                    if (!cleanPart) return null; // Skip empty splits

                    // If it's the very first part and doesn't look like a header line, treat as intro text
                    // Otherwise, render as bullet
                    return (
                        <View key={index} style={styles.listItemContainer}>
                            {index > 0 || text.trim().startsWith("•") ? (
                                <View style={styles.bulletPoint} />
                            ) : null}
                            <Text style={styles.listItemText}>{cleanPart}</Text>
                        </View>
                    );
                })}
            </View>
        );
    }

    if (hasSeqList) {
        const parts = text.split(/(?=\s[a-z]\))/);
        return (
            <View>
                {parts.map((part, index) => {
                    const cleanPart = part.trim();
                    const isListItem = /^[a-z]\)/.test(cleanPart);

                    if (isListItem) {
                        return (
                            <View key={index} style={styles.listItemContainer}>
                                <View style={styles.bulletPoint} />
                                <Text style={styles.listItemText}>{cleanPart}</Text>
                            </View>
                        );
                    }
                    return (
                        <Text key={index} style={styles.sectionText}>
                            {cleanPart}
                        </Text>
                    );
                })}
            </View>
        );
    }

    return <Text style={styles.sectionText}>{text}</Text>;
};

// 2. Section Card Component
type SectionCardProps = {
    title: string;
    icon: string;
    children: React.ReactNode;
};

const SectionCard = ({ title, icon, children }: SectionCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.iconContainer}>
                    <Icon name={icon} size={22} color={PRIMARY_COLOR} />
                </View>
                <Text style={styles.sectionTitle}>{title}</Text>
            </View>
            <View style={styles.cardBody}>
                {typeof children === "string" ? (
                    <FormattedText text={children} />
                ) : (
                    <Text style={styles.sectionText}>{children}</Text>
                )}
            </View>
        </View>
    );
};

// --- Main Screen ---

const PrivacyPolicy = ({ navigation }: AppNavigation) => {
    const [progress, setProgress] = useState(0);

    const handleBackPress = () => {
        navigation.goBack();
    };

    const handleEmailPress = () => {
        Linking.openURL("mailto:customercare@mintaclub.com");
    };

    // Calculate Scroll Progress
    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
        const scrollY = contentOffset.y;
        const contentHeight = contentSize.height;
        const visibleHeight = layoutMeasurement.height;

        const scrollableHeight = contentHeight - visibleHeight;

        if (scrollableHeight > 0) {
            const currentProgress = scrollY / scrollableHeight;
            // Clamp value between 0 and 1
            setProgress(Math.min(Math.max(currentProgress, 0), 1));
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={COLORS.primary} barStyle="light-content" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
                    <Icon
                        name="arrow-back-ios"
                        size={20}
                        color={HARD_BLACK}
                        style={{ marginLeft: 6 }}
                    />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Privacy Policy</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Progress Bar (Pinned below header) */}
            <View style={styles.progressBarTrack}>
                <View
                    style={[styles.progressBarFill, { width: `${progress * 100}%` }]}
                />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                onScroll={handleScroll}
                scrollEventThrottle={16}
            >
                {/* Intro Section */}
                <View style={styles.introContainer}>
                    <Text style={styles.introTitle}>Privacy</Text>
                    <Text style={styles.subHeaderText}>
                        This privacy policy sets out how mintaclub.com uses and protects any
                        information that you give mintaclub.com when you use this website.
                    </Text>
                    <View style={styles.badgeContainer}>
                        <Icon name="verified-user" size={14} color={PRIMARY_COLOR} />
                        <Text style={styles.lastUpdated}>
                            Last Updated: November 09, 2025
                        </Text>
                    </View>
                </View>

                {/* 1. Consent */}
                <SectionCard title="1. Consent & Terms" icon="info">
                    By using our platform (website, application or services), you have
                    voluntarily agreed to consent & abide with this privacy policy. You
                    have the option to disagree to abide by our privacy policy; if you
                    choose disagree, you will not be able to access any portion of our
                    platform or gain access to services provided on this platform.
                </SectionCard>

                {/* 2. What we collect */}
                <SectionCard title="2. What we collect" icon="storage">
                    We may collect the following information: • name • contact information
                    including email address • demographic information such as postcode,
                    preferences and interests • other information relevant to customer
                    surveys and/or offers. For the exhaustive list of cookies we collect
                    see the List of cookies we collect section.
                </SectionCard>

                {/* 3. Usage of information */}
                <SectionCard
                    title="3. What we do with the information"
                    icon="manage-accounts"
                >
                    We require this information to understand your needs and provide you
                    with a better service, and in particular for the following reasons: •
                    Internal record keeping. • We may use the information to improve our
                    products and services. • We may periodically send promotional emails
                    about new products, special offers or other information which we think
                    you may find interesting using the email address which you have
                    provided. • From time to time, we may also use your information to
                    contact you for market research purposes. We may contact you by email,
                    phone, fax or mail. We may use the information to customise the
                    website according to your interests. • Without identifying you
                    personally we may use your information to provide updates on our
                    service offerings and promotional schemes through third party
                    advertising partners ('TPAP'). Our TPAP may use cookies on our website
                    as well as third party websites and social media platforms to
                    understand customer interests to provide updates on our latest service
                    offerings and promotional schemes that are akin to your interests. Our
                    TPAP provide you with complete control over ads experience and you can
                    remove ads shown to you.
                </SectionCard>

                {/* 4. Security */}
                <SectionCard title="4. Security" icon="security">
                    We are committed to ensuring that your information is secure. In order
                    to prevent unauthorised access or disclosure, we have put in place
                    suitable physical, electronic and managerial procedures to safeguard
                    and secure the information we collect online.
                </SectionCard>

                {/* 5. Cookies */}
                <SectionCard title="5. How we use cookies" icon="data-usage">
                    A cookie is a small file which asks permission to be placed on your
                    computer's hard drive. Once you agree, the file is added and the
                    cookie helps analyse web traffic or lets you know when you visit a
                    particular site. Cookies allow web applications to respond to you as
                    an individual. The web application can tailor its operations to your
                    needs, likes and dislikes by gathering and remembering information
                    about your preferences. We use traffic log cookies to identify which
                    pages are being used. This helps us analyse data about web page
                    traffic and improve our website in order to tailor it to customer
                    needs. We only use this information for statistical analysis purposes
                    and then the data is removed from the system. Overall, cookies help us
                    provide you with a better website, by enabling us to monitor which
                    pages you find useful and which you do not. A cookie in no way gives
                    us access to your computer or any information about you, other than
                    the data you choose to share with us. You can choose to accept or
                    decline cookies. Most web browsers automatically accept cookies, but
                    you can usually modify your browser setting to decline cookies if you
                    prefer. This may prevent you from taking full advantage of the
                    website.
                </SectionCard>

                {/* 6. External Links */}
                <SectionCard title="6. Links to other websites" icon="link">
                    Our website may contain links to other websites of interest. However,
                    once you have used these links to leave our site, you should note that
                    we do not have any control over that other website. Therefore, we
                    cannot be responsible for the protection and privacy of any
                    information which you provide whilst visiting such sites and such
                    sites are not governed by this privacy statement. You should exercise
                    caution and look at the privacy statement applicable to the website in
                    question.
                </SectionCard>

                {/* 7. Controlling Info */}
                <SectionCard title="7. Controlling your info" icon="tune">
                    You may choose to restrict the collection or use of your personal
                    information in the following ways: • whenever you are asked to fill in
                    a form on the website, look for the box that you can click to indicate
                    that you do not want the information to be used by anybody for direct
                    marketing purposes • if you have previously agreed to us using your
                    personal information for direct marketing purposes, you may change
                    your mind at any time by writing to or emailing us at
                    customercare@mintaclub.com. We will not sell, distribute or lease
                    your personal information to third parties unless we have your
                    permission or are required by law to do so. We may use your personal
                    information to send you promotional information about third parties
                    which we think you may find interesting if you tell us that you wish
                    this to happen. You may request details of personal information which
                    we hold about you under the Data Protection Act 1998. A small fee will
                    be payable. If you would like a copy of the information held on you
                    please write to us at customercare@mintaclub.com. If you believe that
                    any information we are holding on you is incorrect or incomplete,
                    please write to or email us as soon as possible, at the above address.
                    We will promptly correct any information found to be incorrect.
                </SectionCard>

                {/* 8. Opting Out */}
                <SectionCard title="8. Opting Out" icon="block">
                    You have the option of not disclosing Your Sensitive Personal Data or
                    Information to Us. You can also ask us to remove your data from our
                    database by sending a mail to us at customercare@mintaclub.com. In the
                    event that You choose not to disclose Sensitive Personal Information,
                    you may not be able to access multiple areas of the Platform or avail
                    our e-commerce facility / services provided on the Platform.
                </SectionCard>

                {/* 9. Marketing */}
                <SectionCard title="9. Marketing & Promotions" icon="campaign">
                    FTH may use your information to provide you with better platform
                    user-experience, send information on products and services which may
                    be of interest to you, send via Short Messaging Services (SMS)
                    marketing promotions, and share such personal information to our
                    business partners on a need-to-know basis to render effective services
                    for better customer experience.
                </SectionCard>

                {/* 10. NDNC */}
                <SectionCard title="10. NDNC Policy" icon="call">
                    By using the Platform, you hereby authorize Us to contact You via
                    email, phone, or SMS (Short Message Service), other applications
                    (android or apple) linked to phone number on the contact details so
                    provided, to furnish You with information about Our Products,
                    Services, product delivery, marketing promotions, & other allied
                    services offered by FTH on its platform. This authorization is licit
                    for the mentioned purposes irrespective of whether You are registered
                    with the NDNC (National Do Not Call) registry.
                </SectionCard>

                {/* 11. Indemnity */}
                <SectionCard title="11. Indemnity" icon="verified-user">
                    You agree to indemnify and hold FTH harmless from:(i) any actions,
                    claims, demands, suits, damages, losses, penalties, interest and other
                    charges and expenses (including legal fees and other dispute
                    resolution costs) made by any third party due to or arising out of any
                    violation of the terms of this Policy; (ii)any acts or deeds,
                    including for any non-compliance or violation, of any applicable law,
                    rules, regulations on Your part; or (iii) for violations committed by
                    You.
                </SectionCard>

                {/* 12. Governing Law */}
                <SectionCard title="12. Governing Law" icon="gavel">
                    The invalidity or unenforceability of any part of this Policy shall
                    not prejudice or affect the validity or enforceability of the
                    remainder of this Policy. This Policy has been prepared under the
                    provisions of the Indian Information Technology Act, 2000 ("IT Act")
                    and its corresponding rules as enshrined under the Information
                    Technology (Reasonable Security Practices and Procedures and Sensitive
                    Personal Data or Information) Rules, 2011 ("IT Rules") to monitor
                    information (including sensitive personal data or information)
                    collected, received, possessed, stored, dealt with, or handled by FTH.
                </SectionCard>

                {/* 13. Grievances */}
                <SectionCard title="13. Grievances" icon="contact-mail">
                    Should you have any grievances about the processing of your personal
                    information or the privacy policy, you may contact:{"\n"}
                    Minta Club Private Limited{"\n"}
                    HI-76, Harmu Colony, Ranchi - 834002{"\n"}
                    Email:{" "}
                    <Text
                        style={{ color: PRIMARY_COLOR, fontWeight: "bold" }}
                        onPress={handleEmailPress}
                    >
                        info@mintaclub.com
                    </Text>
                </SectionCard>

                <View style={styles.footerSpace} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: BG_COLOR,
    },
    // Header Styles
    header: {
        paddingHorizontal: 20,
        paddingVertical: 15,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: COLORS.primary,
        zIndex: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 50,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: COLORS.white,
        letterSpacing: 0.5,
    },

    // Progress Bar Styles
    progressBarTrack: {
        width: "100%",
        height: 5,
        backgroundColor: "rgba(0,0,0,0.05)",
        zIndex: 20,
    },
    progressBarFill: {
        height: "100%",
        backgroundColor: PRIMARY_COLOR,
        borderRadius: 2,
    },

    // Scroll Content
    scrollContent: {
        padding: 20,
    },
    introContainer: {
        marginBottom: 30,
        alignItems: "center",
    },
    introTitle: {
        fontSize: 28,
        fontWeight: "bold",
        color: PRIMARY_COLOR,
        marginBottom: 8,
    },
    subHeaderText: {
        fontSize: 15,
        color: BODY_TEXT_60,
        textAlign: "center",
        lineHeight: 22,
        paddingHorizontal: 10,
    },
    badgeContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 15,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.05)",
    },
    lastUpdated: {
        fontSize: 12,
        color: BODY_TEXT_80,
        fontWeight: "600",
        marginLeft: 6,
    },

    // Card Styles
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 24,
        marginBottom: 20,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.04,
        shadowRadius: 20,
        elevation: 3,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.02)",
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: `${PRIMARY_COLOR}15`,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: HARD_BLACK,
        flex: 1,
    },
    cardBody: {
        paddingLeft: 4,
    },
    sectionText: {
        fontSize: 15,
        color: BODY_TEXT,
        lineHeight: 26,
        fontWeight: "400",
    },

    // List Formatting Styles
    listItemContainer: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginTop: 12,
        marginBottom: 4,
        paddingRight: 10,
    },
    bulletPoint: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: ACCENT_COLOR,
        marginTop: 10,
        marginRight: 12,
    },
    listItemText: {
        flex: 1,
        fontSize: 15,
        color: BODY_TEXT,
        lineHeight: 24,
    },

    footerSpace: {
        height: 40,
    },
});

export default PrivacyPolicy;