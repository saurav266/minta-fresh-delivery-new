import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './styles';

export interface TopAppBarProps {
    onBack: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ onBack }) => {
    return (
        <View style={styles.topBar}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
                <Icon name="arrow-back" size={24} color="#222222" />
            </TouchableOpacity>
            <Text style={styles.title}>Order Details</Text>
            <TouchableOpacity style={styles.historyButton}>
                <Icon name="history" size={24} color="#222222" />
            </TouchableOpacity>
        </View>
    );
};
