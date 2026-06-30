import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';

export interface AmountSummarySectionProps {
    itemTotal: any;
    deliveryFee: any;
    platformFee: any;
    subtotal: any;
    totalPay: any;
    parseToDecimal: (val: any) => number;
}

export const AmountSummarySection: React.FC<AmountSummarySectionProps> = ({
    itemTotal,
    deliveryFee,
    platformFee,
    subtotal,
    totalPay,
    parseToDecimal,
}) => {
    return (
        <>
            <Text style={styles.sectionTitle}>Amount Summary</Text>
            <View style={styles.summarySection}>
                <View style={styles.summaryRow}>
                    <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Item Total</Text>
                    <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(itemTotal).toFixed(2)}</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Delivery Fee</Text>
                    <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(deliveryFee).toFixed(2)}</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Platform Fee</Text>
                    <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(platformFee).toFixed(2)}</Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryTotal}>Total Payable</Text>
                    <Text style={styles.summaryTotal}>₹{parseToDecimal(subtotal).toFixed(2)}</Text>
                </View>
                <View style={styles.earningsBox}>
                    <View style={styles.summaryRow}>
                        <Text style={styles.earningsText}>Your Earnings</Text>
                        <Text style={styles.earningsText}>₹{parseToDecimal(totalPay).toFixed(2)}</Text>
                    </View>
                </View>
            </View>
        </>
    );
};
