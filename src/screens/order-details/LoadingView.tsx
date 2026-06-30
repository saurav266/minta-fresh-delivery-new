import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './styles';

export interface LoadingViewProps {
    onBack: () => void;
}

export const LoadingView: React.FC<LoadingViewProps> = ({ onBack }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.topBar}>
                <TouchableOpacity style={styles.backButton} onPress={onBack}>
                    <Icon name="arrow-back" size={24} color="#222222" />
                </TouchableOpacity>
                <Text style={styles.title}>Order Details</Text>
                <View style={styles.historyButton} />
            </View>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#8819c8" />
            </View>
        </SafeAreaView>
    );
};
