import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';

export interface ItemsSectionProps {
    items: Array<{
        id: string;
        product: {
            name: string;
            weight?: string | null;
            pieces?: string | number | null;
        };
        quantity: number;
        totalPrice: any;
    }>;
    parseToDecimal: (val: any) => number;
}

export const ItemsSection: React.FC<ItemsSectionProps> = ({ items, parseToDecimal }) => {
    return (
        <>
            <Text style={styles.sectionTitle}>Items</Text>
            <View style={styles.itemsSection}>
                {items.map((item, index) => (
                    <View key={item.id} style={[styles.itemRow, index === items.length - 1 ? styles.itemRowLast : {}]}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemName}>
                                {item.product.name}
                                {item.product.weight ? ` (${item.product.weight})` : ''}
                                {item.product.pieces ? ` (${item.product.pieces} pcs)` : ''}
                            </Text>
                            <Text style={styles.itemQty}>Qty: {item.quantity}</Text>
                        </View>
                        <Text style={styles.itemPrice}>₹{parseToDecimal(item.totalPrice).toFixed(2)}</Text>
                    </View>
                ))}
            </View>
        </>
    );
};
