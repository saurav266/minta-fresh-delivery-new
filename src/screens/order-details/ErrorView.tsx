import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './styles';

export interface ErrorViewProps {
    onBack: () => void;
    onRetry: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({ onBack, onRetry }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.topBar}>
                <TouchableOpacity style={styles.backButton} onPress={onBack}>
                    <Icon name="arrow-back" size={24} color="#222222" />
                </TouchableOpacity>
                <Text style={styles.title}>Order Details</Text>
                <View style={styles.historyButton} />
            </View>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                <Text style={{ fontSize: 16, color: '#888888', textAlign: 'center', marginBottom: 20 }}>
                    Failed to load order details.
                </Text>
                <TouchableOpacity style={{ padding: 12, backgroundColor: '#8819c8', borderRadius: 8 }} onPress={onRetry}>
                    <Text style={{ color: '#ffffff', fontWeight: 'bold' }}>Retry</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};
