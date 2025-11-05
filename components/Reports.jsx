import { Feather } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function Reports() {
  return (
    <View>
      <Text style={styles.sectionTitle}>Reports</Text>

      <View style={styles.card}>
        {/* Left side: Image + Text */}
        <View style={styles.leftSection}>
          <Image
            source={require("../assets/images/report.jpg")}
            style={styles.image}
          />
          <Text style={styles.text}>Statement</Text>
        </View>

        {/* Right side: Arrow */}
        <TouchableOpacity style={styles.statementContainer}>
          <Feather name="chevron-right" size={18} color="#887337" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0F1932",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginHorizontal: 15,
    borderRadius: 15,
    marginTop: 5,
    fontFamily: "Inter_400Regular",
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4D586E",
    marginBottom: 12,
    marginLeft: 20,
    marginVertical: 30,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  image: {
    height: 40,
    width: 50,
    resizeMode: "contain",
    // backgroundColor: "#000E28",
    borderRadius: 6,
    paddingVertical: 2,
  },

  text: {
    marginLeft: 10,
    fontSize: 15,
    color: "#687287",
    fontWeight: "300",
    fontFamily: "Inter_700Bold",
  },

  arrow: {
    fontSize: 18,
    fontWeight: "600",
    color: "#887337",
  },
});
