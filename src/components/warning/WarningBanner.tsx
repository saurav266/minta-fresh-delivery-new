import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useWarningData } from './useWarningData';
import { WarningItem } from './types';
import WarningSlide from './WarningSlide';

const { width } = Dimensions.get('window');

const WarningBannerSlider: React.FC = () => {
  const warningListRef = useRef<FlatList>(null);
  const [warningIndex, setWarningIndex] = useState(0);
  const activeSlides = useWarningData();

  // --- AUTO-SCROLL LOGIC ---
  useEffect(() => {
    if (activeSlides.length <= 1) return;

    const interval = setInterval(() => {
      setWarningIndex(prevIndex => {
        const nextIndex =
          prevIndex >= activeSlides.length - 1 ? 0 : prevIndex + 1;
        
        if (warningListRef.current) {
          warningListRef.current.scrollToIndex({
            index: nextIndex,
            animated: true,
          });
        }
        return nextIndex;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [activeSlides.length]);

  const getItemLayout = (_: any, index: number) => ({
    length: width,
    offset: width * index,
    index,
  });

  if (activeSlides.length === 0) return null;

  return (
    <View style={styles.warningContainer}>
      <FlatList
        ref={warningListRef}
        data={activeSlides}
        renderItem={({ item }) => <WarningSlide item={item} />}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        getItemLayout={getItemLayout}
        snapToInterval={width - 30}
        decelerationRate="fast"
        onScrollToIndexFailed={info => {
          setTimeout(() => {
            warningListRef.current?.scrollToIndex({
              index: info.index,
              animated: true,
            });
          }, 500);
        }}
      />
    </View>
  );
};

export default WarningBannerSlider;

const styles = StyleSheet.create({
  warningContainer: {
    height: 70,
    marginTop: 0,
  },
});
