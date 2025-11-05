import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function SuggestedForYou() {
  const suggestions = [
    {
      id: 1,
      title: "Refer UK friends to MonieWorld",
      image: require("../assets/images/design.png"),
      imageStyle: { width: 200, height: 90, marginTop: 40 },
    },
    {
      id: 2,
      title: "Refer friends to Moniepoint",
      image: require("../assets/images/referalIcon.png"),
      imageStyle: { width: 150, height: 100, marginTop: 30 },
    },
  ];

  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>Suggested For You</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {suggestions.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Image
              source={item.image}
              style={[styles.cardImage, item.imageStyle]}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 20,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4D586E",
    marginBottom: 12,
    marginLeft: 15,
  },

  scrollContainer: {
    paddingHorizontal: 15,
  },

  card: {
    width: 130,
    height: 170,
    backgroundColor: "#0F1932",
    borderRadius: 15,
    marginRight: 12,
    padding: 12,
    justifyContent: "space-between",
  },

  cardTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#fff",
    marginTop: 10,
  },

  cardImage: {
    resizeMode: "contain",
    alignSelf: "center",
  },
});
