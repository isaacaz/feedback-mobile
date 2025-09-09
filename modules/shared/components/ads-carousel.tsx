import Carousel from "react-native-reanimated-carousel";
import { Image } from "expo-image";

import * as React from "react";
import { View } from "react-native";
import { interpolate } from "react-native-reanimated";

import { useAnnouncements } from "@/modules/announcements/hooks/use-announcement";

type Props = {
  width: number;
  height: number;
};

export const AdsCarousel: React.FC<Props> = ({ height, width }) => {
  const announcementsQuery = useAnnouncements();
  const announcement = announcementsQuery.data ?? [];

  const animationStyle = React.useCallback((value: number) => {
    "worklet";

    const zIndex = interpolate(value, [-1, 0, 1], [10, 20, 30]);
    const scale = interpolate(value, [-1, 0, 1], [1.25, 1, 0.25]);
    const opacity = interpolate(value, [-0.75, 0, 1], [0, 1, 0]);

    return {
      transform: [{ scale }],
      zIndex,
      opacity,
    };
  }, []);

  if (announcementsQuery.isLoading) {
    return null;
  }
  if (announcementsQuery.isError || announcement.length === 0) {
    return null;
  }

  return (
    <View style={{ flex: 1 }}>
      <Carousel
        loop
        width={width}
        height={height}
        style={{
          width: width,
          height: height,
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
        autoPlayInterval={4000}
        autoPlay
        data={announcement}
        customAnimation={animationStyle}
        scrollAnimationDuration={1500}
        pagingEnabled
        renderItem={({ index, item }) => (
          <View
            style={{
              pointerEvents: "none",
            }}
          >
            <Image
              source={item.resource?.url}
              style={{ width, height, borderRadius: 16 }}
              pointerEvents="none"
            />
          </View>
        )}
      />
    </View>
  );
};
