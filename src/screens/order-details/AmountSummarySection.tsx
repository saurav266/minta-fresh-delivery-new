import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';

export interface AmountSummarySectionProps {
    itemTotal: any;
    deliveryFee: any;
    platformFee: any;
    gstOnPlatform?: any;
    packingFee: any;
    surcharge: any;
    subtotal: any;
    totalPay: any;
    deliveryPay?: any;
    parseToDecimal: (val: any) => number;
    hideBillingDetails?: boolean;
    payments?: any[];
    paidAmount?: any;
    paymentMethod?: string;
}

export const AmountSummarySection: React.FC<AmountSummarySectionProps> = ({
    itemTotal,
    deliveryFee,
    platformFee,
    gstOnPlatform,
    packingFee,
    surcharge,
    subtotal,
    totalPay,
    parseToDecimal,
    deliveryPay,
    hideBillingDetails,
    payments,
    paidAmount,
    paymentMethod,
}) => {
    const grossTotal = (
        parseToDecimal(itemTotal) +
        parseToDecimal(deliveryFee) +
        parseToDecimal(platformFee) +
        parseToDecimal(gstOnPlatform) +
        parseToDecimal(packingFee) +
        parseToDecimal(surcharge)
    );

    let walletPaid = 0;
    if (Array.isArray(payments) && payments.length > 0) {
        walletPaid = payments
            .filter((p: any) => p.method === 'WALLET' && (p.status === 'PAID' || p.status === 'SUCCESS'))
            .reduce((sum: number, p: any) => sum + parseToDecimal(p.amount), 0);
    } else if (paymentMethod === 'WALLET') {
        walletPaid = parseToDecimal(paidAmount) || grossTotal;
    }

    const netPayable = Math.max(0, parseToDecimal(grossTotal - walletPaid));

    return (
        <>
            <Text style={styles.sectionTitle}>Amount Summary</Text>
            <View style={styles.summarySection}>
                {hideBillingDetails ? (
                    <View style={styles.earningsBox}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.earningsText}>Your Earnings</Text>
                            <Text style={styles.earningsText}>₹{parseToDecimal(totalPay > 0 ? totalPay : deliveryPay).toFixed(2)}</Text>
                        </View>
                    </View>
                ) : (
                    <>
                        <View style={styles.summaryRow}>
                            <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Item Total</Text>
                            <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(itemTotal).toFixed(2)}</Text>
                        </View>
                        {parseToDecimal(deliveryFee) > 0 && (
                            <View style={styles.summaryRow}>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Delivery Fee</Text>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(deliveryFee).toFixed(2)}</Text>
                            </View>
                        )}
                        {parseToDecimal(platformFee) > 0 && (
                            <View style={styles.summaryRow}>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Platform Fee</Text>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(platformFee).toFixed(2)}</Text>
                            </View>
                        )}
                        {parseToDecimal(gstOnPlatform) > 0 && (
                            <View style={styles.summaryRow}>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>GST (18% on Platform Fee)</Text>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(gstOnPlatform).toFixed(2)}</Text>
                            </View>
                        )}
                        {parseToDecimal(packingFee) > 0 && (
                            <View style={styles.summaryRow}>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Packing Fee</Text>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(packingFee).toFixed(2)}</Text>
                            </View>
                        )}
                        {parseToDecimal(surcharge) > 0 && (
                            <View style={styles.summaryRow}>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>Surcharge</Text>
                                <Text style={{ fontSize: 14, color: '#4a4a4a' }}>₹{parseToDecimal(surcharge).toFixed(2)}</Text>
                            </View>
                        )}
                        {walletPaid > 0 && (
                            <View style={styles.summaryRow}>
                                <Text style={{ fontSize: 14, color: '#16A34A', fontWeight: '600' }}>Paid via Wallet</Text>
                                <Text style={{ fontSize: 14, color: '#16A34A', fontWeight: '600' }}>- ₹{walletPaid.toFixed(2)}</Text>
                            </View>
                        )}
                        <View style={styles.summaryDivider} />
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryTotal}>Total Payable by Customer</Text>
                            <Text style={styles.summaryTotal}>
                                ₹{netPayable.toFixed(2)}
                            </Text>
                        </View>
                        <View style={styles.earningsBox}>
                            <View style={styles.summaryRow}>
                                <Text style={styles.earningsText}>Your Earnings</Text>
                                <Text style={styles.earningsText}>₹{parseToDecimal(totalPay > 0 ? totalPay : deliveryPay).toFixed(2)}</Text>
                            </View>
                        </View>
                    </>
                )}
            </View>
        </>
    );
};
