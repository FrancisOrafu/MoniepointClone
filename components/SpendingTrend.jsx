import { Feather } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";
export default function SpendingTrend() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>Spending Trend</Text>

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.dropdown}>
            <Text style={styles.dropdownText}>This Week</Text>
            <Feather
              name="chevron-down"
              size={20}
              color="#FFD75E"
              style={styles.icon}
            />
          </View>
        </View>
        <Image
          source={require("../assets/images/spendingTrend.png")}
          style={styles.chartImage}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4D586E",
    marginBottom: 12,
    marginLeft: 15,
    fontFamily: "Inter_500Medium",
  },

  card: {
    backgroundColor: "#0F1932",
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 15,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#232311",
    width: 120,
    height: 40,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  dropdownText: {
    color: "#CFB760",
    fontSize: 15,
    paddingTop: 3,
    fontWeight: "400",
    marginRight: 1,
    fontFamily: "Inter_700Bold,",
  },
  icon: {
    marginTop: 2,
    marginLeft: 4,
  },
  chartImage: {
    width: "100%",
    height: 220,
    borderRadius: 10,
  },
});
