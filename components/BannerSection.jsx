import React, { useRef, useState } from "react";
import { Dimensions, Image, ScrollView, StyleSheet, View } from "react-native";

const { width } = Dimensions.get("window");

const banners = [
  require("../assets/images/banner1.jpg"),
  require("../assets/images/banner2.jpg"),
];

export default function BannerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef();

  const handleScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / (width - 40));
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onScroll={handleScroll}
        scrollEventThrottle={16}
        ref={scrollRef}
      >
        {banners.map((banner, index) => (
          <Image
            key={index}
            source={banner}
            style={[styles.banner, { width: width - 40 }]}
          />
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={styles.dotsContainer}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              activeIndex === index ? styles.activeDot : null,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  banner: {
    height: 120,
    borderRadius: 12,
    marginRight: 10,
    resizeMode: "cover",
  },
  dotsContainer: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#dccf82ff",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#BAA847", // active dot color
  },
});
