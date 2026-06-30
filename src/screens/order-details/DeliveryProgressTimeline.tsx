import React from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './styles';

export interface DeliveryProgressTimelineProps {
    progressIndex: number;
}

export const DeliveryProgressTimeline: React.FC<DeliveryProgressTimelineProps> = ({ progressIndex }) => {
    return (
        <>
            <Text style={styles.sectionTitle}>Delivery Progress</Text>
            <View style={styles.timelineContainer}>
                <View style={styles.timeline}>
                    <View style={styles.timelineStep}>
                        <View style={[
                            styles.timelineCircle,
                            progressIndex > 0 ? styles.circleCompleted : progressIndex === 0 ? [styles.circleCurrent, styles.circleRing] : [styles.circleUpcoming, { opacity: 0.5 }]
                        ]}>
                            <Icon name={progressIndex > 0 ? "check" : "assignment"} size={16} color={progressIndex < 0 ? "#4a4a4a" : "#ffffff"} />
                        </View>
                        <Text style={[styles.stepLabel, progressIndex === 0 && styles.stepLabelCurrent, progressIndex < 0 && { opacity: 0.5 }]}>Accepted</Text>
                    </View>
                    <View style={[styles.timelineLine, progressIndex > 1 ? undefined : progressIndex === 1 ? styles.timelineLineCurrent : styles.timelineLineUpcoming, { marginHorizontal: 0 }]} />

                    <View style={styles.timelineStep}>
                        <View style={[
                            styles.timelineCircle,
                            progressIndex > 1 ? styles.circleCompleted : progressIndex === 1 ? [styles.circleCurrent, styles.circleRing] : [styles.circleUpcoming, { opacity: 0.5 }]
                        ]}>
                            <Icon name={progressIndex > 1 ? "check" : "store"} size={16} color={progressIndex < 1 ? "#4a4a4a" : "#ffffff"} />
                        </View>
                        <Text style={[styles.stepLabel, progressIndex === 1 && styles.stepLabelCurrent, progressIndex < 1 && { opacity: 0.5 }]}>Picked Up</Text>
                    </View>
                    <View style={[styles.timelineLine, progressIndex > 2 ? undefined : progressIndex === 2 ? styles.timelineLineCurrent : styles.timelineLineUpcoming, { marginHorizontal: 0 }]} />

                    <View style={styles.timelineStep}>
                        <View style={[
                            styles.timelineCircle,
                            progressIndex > 2 ? styles.circleCompleted : progressIndex === 2 ? [styles.circleCurrent, styles.circleRing] : [styles.circleUpcoming, { opacity: 0.5 }]
                        ]}>
                            <Icon name={progressIndex > 2 ? "check" : "local-shipping"} size={16} color={progressIndex < 2 ? "#4a4a4a" : "#ffffff"} />
                        </View>
                        <Text style={[styles.stepLabel, progressIndex === 2 && styles.stepLabelCurrent, progressIndex < 2 && { opacity: 0.5 }]}>In Transit</Text>
                    </View>
                    <View style={[styles.timelineLine, progressIndex > 3 ? undefined : progressIndex === 3 ? styles.timelineLineCurrent : styles.timelineLineUpcoming, { marginHorizontal: 0 }]} />

                    <View style={styles.timelineStep}>
                        <View style={[
                            styles.timelineCircle,
                            progressIndex >= 3 ? styles.circleCompleted : [styles.circleUpcoming, { opacity: 0.5 }]
                        ]}>
                            <Icon name={progressIndex >= 3 ? "check" : "home"} size={16} color={progressIndex < 3 ? "#4a4a4a" : "#ffffff"} />
                        </View>
                        <Text style={[styles.stepLabel, progressIndex >= 3 && styles.stepLabelCurrent, progressIndex < 3 && { opacity: 0.5 }]}>Delivered</Text>
                    </View>
                </View>
            </View>
        </>
    );
};
