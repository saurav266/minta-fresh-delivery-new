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

// 1. Formats text that has "a) ... b) ..." into a vertical list
const FormattedText = ({ text }: { text: string }) => {
    const hasList = text.includes(" a) ") || text.includes(" b) ");

    if (hasList) {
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
                {typeof children === 'string' ? (
                    <FormattedText text={children} />
                ) : (
                    <Text style={styles.sectionText}>{children}</Text>
                )}
            </View>
        </View>
    );
};

// --- Main Screen ---

const TermsAndConditions = ({ navigation }: AppNavigation) => {
    const [progress, setProgress] = useState(0);

    const handleBackPress = () => {
        navigation.goBack();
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
                    <Icon name="arrow-back-ios" size={20} color={HARD_BLACK} style={{ marginLeft: 6 }} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Terms of Service</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Progress Bar (Pinned below header) */}
            <View style={styles.progressBarTrack}>
                <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                onScroll={handleScroll}
                scrollEventThrottle={16} // Ensures smooth updates (approx 60fps)
            >
                {/* Intro Section */}
                <View style={styles.introContainer}>
                    <Text style={styles.introTitle}>Agreement</Text>
                    <Text style={styles.subHeaderText}>
                        Minta Club Pvt Ltd. (“FTH”) is the owner of the brand mintafresh.com
                        and the website www.mintafresh.com.
                    </Text>
                    <View style={styles.badgeContainer}>
                        <Icon name="verified-user" size={14} color={PRIMARY_COLOR} />
                        <Text style={styles.lastUpdated}>Last Updated: November 09, 2025</Text>
                    </View>
                </View>

                {/* 1. Registration & Privacy */}
                <SectionCard title="1. Registration & Privacy" icon="privacy-tip">
                    The platform provides for registration process to serve its customer better and may now or in the future collect the following personally identifiable information to serve you better: a) Name including first and last name; b) email address; c) mobile phone numbers and contact details; d) Postal Pin code; e) Personal demographic profile like your age, gender, occupation, location, education, address etc., By completing the registration or placing an order, the Customer agrees to receive promotional and transactional communication.
                </SectionCard>

                {/* 2. Who Can Sign Up */}
                <SectionCard title="2. Who Can Sign Up" icon="person-add">
                    Any person can sign up for services provided if he or she is competent to enter a contract. Section 11 of the Indian Contract Act, 1872 specifies that every person is competent to contract provided he or she has attained the age of 18 years, is of sound mind and not disqualified from contracting by any other law to which he or she is subject to.
                </SectionCard>

                {/* 3. Access Terms */}
                <SectionCard title="3. Terms of Access" icon="vpn-key">
                    FTH grants customers limited access rights for personal use on this platform and not to download (other than page caching) or edit any portion of it. The access to this platform is for personal use of the Customer and not for any commercial use or to access its contents to collect and use of product listings, descriptions, or prices; any derivative use of this platform or any use of data mining, robots, or similar data gathering and extraction tools. No portions of this platform may be reproduced, duplicated, copied, sold, resold or otherwise exploited for any commercial purpose without express written consent of FTH. Further no Customer is authorized to frame or utilize framing techniques to enclose any trademark, logo, or other proprietary information (including images, text, page layout, or form) on the platform without express written consent of FTH. Any unauthorized use automatically terminates the permission granted by FTH.
                </SectionCard>

                {/* 4. Pricing */}
                <SectionCard title="4. Pricing Policy" icon="attach-money">
                    Prices displayed for all the products on www.mintafresh.com exclude GST. The prices of all products mentioned at the time of ordering will be charged on the date of the delivery except for fresh food products. In case fresh food prices are higher or lower on the date of delivery, additional charges will be collected or refunded at the time of the delivery of the order.
                </SectionCard>

                {/* 5. Delivery */}
                <SectionCard title="5. Delivery & Handling" icon="local-shipping">
                    FTH may impose delivery and handling fees and taxes from time to time. FTH endeavours to fulfil orders on time, but the actual delivery time may differ from the delivery time stated at the time of placing the order. Delivery delays will be communicated by FTH.
                </SectionCard>

                {/* 6. Cancellation */}
                <SectionCard title="6. Order Cancellation" icon="cancel">
                    A Customer can opt to cancel order within 15 minute for the order placed either online or by calling our customer service and receive refund of advance paid if any. This is not applicable for Express delivery orders since those are processed and shipped immediately. To avoid any damage claims after delivery, users are recommended to inspect the product seal before accepting the order. FTH reserves the right to cancel any order at its discretion based on product availability or if it suspects any fraudulent transaction by a customer or breaches the terms & conditions of using the platform.
                </SectionCard>

                {/* 7. Return & Refunds */}
                <SectionCard title="7. Returns & Refunds" icon="assignment-return">
                    FTH believes in Centum Customer satisfaction and "no questions asked return and refund policy" for issues relating to quality or freshness of its supplies. Customer may request for a refund/replacement within 1 hours of delivery of the products in case of any quality issues. The mode of refund shall be as determined by FTH from time to time, such as, credit to mintacash, or to the original payment source. However, considering the order value and challenges to refund for cash on delivery orders in particular, the refunds will be applied to the subsequent purchases or credited to Customers mintacash account.
                </SectionCard>

                {/* 8. Customer Acceptance */}
                <SectionCard title="8. Customer Acceptance" icon="check-circle">
                    I hereby agree upon: a) To pay extra cost claimed by FTH in the case of redelivery due to wrong name or address or any other wrong information provided while booking order. b) To use the platform to transact for lawful purposes in compliance with all applicable laws and regulation. c) To provide authentic and true information in all instances and authorize FTH to validate the information provided at any point to time and reject registration if any details are found to be untrue wholly or partly. d) To access the services made available on the platform and to purchase the products offered at my own risk after using best and prudent judgement as a well-informed Customer. e) That the delivery address provided is correct and proper in all respects. f) That the product descriptions have been carefully checked before placing the order and agree to be bound by the terms and conditions of sale. g) That there may be excess / short quantity when ordering a cut SKU of a particular product.
                </SectionCard>

                {/* 9. Obligations */}
                <SectionCard title="9. Obligations" icon="gavel">
                    I hereby unconditionally undertake not to use the Platform for: a) Disseminating any objectionable material, harassing, libelous, abusive, threatening, harmful, vulgar, obscene, or any unlawful activity. b) To transmit material that constitutes a criminal offence or results in civil liability or otherwise breaches any relevant laws, regulations or code of practice. c) To gain unauthorized access to other computer network systems. d) Interfere with any other person's right to use or enjoyment of the platform. Breach of applicable laws. e) Interfere or disrupt networks or web sites connected to the platform. f) Make, transmit or store electronic copies of materials protected by copyright without the permission of FTH. g) To post customer review feedback in violation of this policy or right of any third party, including copyright, trademark, privacy or other personal or proprietary right(s), and cause injury to any person or entity. h) To post comments containing libelous or otherwise unlawful, threatening, abusive or obscene material, or contain software viruses, political campaigning, commercial solicitation, chain letters, mass mailings or any form of "spam". i) Not to use a false email address, impersonate any person or entity, or otherwise mislead as to the origin of any Customer feedback submitted on the Platform. j) To be solely responsible for the content of any Customer Feedback made and agree upon to indemnify FTH for all claims resulting from such Customer Feedback submitted.
                </SectionCard>

                {/* 10. Reviews */}
                <SectionCard title="10. Reviews & Feedback" icon="rate-review">
                    To post customer review feedback in violation of this policy or right of any third party, including copyright, trademark, privacy or other personal or proprietary right(s), and cause injury to any person or entity.
                </SectionCard>

                {/* 11. Unsubscribe */}
                <SectionCard title="11. Unsubscribe Process" icon="unsubscribe">
                    By taking the steps below, you can choose not to get any marketing or sales messages from us in the future. You can unsubscribe by emailing: customercare@mintaclub.com or by writing to Minta Club Private Limited HI-76, Harmu Colony, Ranchi – 834002, Email: info@mintaclub.com.
                </SectionCard>

                {/* 12. Pictures & Colors */}
                <SectionCard title="12. Pictures & Colors" icon="palette">
                    FTH has made every effort to display the products and its colors on the platform as accurately as possible. FTH does not guarantee nor take responsibility for variations in pictorial representations for fresh foods and colors variation due to technical reasons.
                </SectionCard>

                {/* 13. Modifications */}
                <SectionCard title="13. Modifications" icon="edit-note">
                    FTH reserves unconditional right to modify terms and conditions of transacting business on mintafresh platform without any prior notification and consent of customers. When a registered customer accesses mintafresh platform, he or she is deemed to have accepted the latest version of the Terms & Conditions on the Site.
                </SectionCard>

                {/* 14. Governing Law */}
                <SectionCard title="14. Governing Law" icon="balance">
                    All disputes arising out of or in doing business on the platform shall be amicably settled at the first instance by mutual discussions and negotiations. In the event the dispute is not resolved then the same may be referred to arbitration in accordance with the provisions of the Arbitration and Conciliation Act, 1996 or any enactment of statutory modification thereof. The arbitration proceedings shall be in the English/Hindi language and shall be held in Ranchi. The award of the arbitral tribunal shall be final and binding upon the parties and no appeal against the same shall lie to any court. The courts of competent jurisdiction in Bangalore shall have exclusive jurisdiction over any dispute, differences or claims arising out of this agreement.
                </SectionCard>

                {/* 15. Intellectual Property */}
                <SectionCard title="15. Intellectual Property" icon="copyright">
                    The Customer acknowledges that access to this platform does not confer and shall not be considered as conferring upon anyone any license under any of FTH or any third party's intellectual property rights. FTH expressly reserve all intellectual property rights in all text, programs, products, processes, technology, content, and other materials, which appear on the Platform. All rights, including copyright, on this platform is owned by FTH.
                </SectionCard>

                {/* 16. Indemnity */}
                <SectionCard title="16. Indemnity" icon="security">
                    As a Customer, I hereby agree upon to defend, indemnify and hold harmless FTH, its employees, directors, officers, agents and their successors and assigns from and against any and all claims, liabilities, damages, losses, costs and expenses, including attorney's fees, caused by or arising out of claims based upon my actions or inactions, which may result in any loss or liability to FTH or any third party including but not limited to breach of any warranties, representations or undertakings or in relation to the non-fulfilment of any obligations under this User Agreement or arising out of violation of any applicable laws, regulations including but not limited to Intellectual Property Rights, payment of statutory dues and taxes, claim of libel, defamation, violation of rights of privacy or publicity, loss of service to other subscribers and infringement of intellectual property or other rights.
                </SectionCard>

                {/* 17. Grievances */}
                <SectionCard title="17. Grievances" icon="contact-support">
                    Details of the Grievance contact is given below;{"\n"}
                    Minta Club Private Limited{"\n"}
                    HI-76, Harmu Colony, Ranchi – 834002{"\n"}
                    Email: info@mintaclub.com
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
        // Ensure header sits above everything but below progress bar logic if we want overlay, 
        // but here we are stacking vertically.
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
        width: '100%',
        height: 5, // Very thin, elegant line
        backgroundColor: 'rgba(0,0,0,0.05)', // Very faint track
        zIndex: 20,
    },
    progressBarFill: {
        height: '100%',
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
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 15,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    lastUpdated: {
        fontSize: 12,
        color: BODY_TEXT_80,
        fontWeight: '600',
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
        borderColor: 'rgba(0,0,0,0.02)',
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

export default TermsAndConditions;