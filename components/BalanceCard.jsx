import { Feather } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function BalanceCard() {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balanceAmount}>₦XX.XX</Text>
      </View>

      <TouchableOpacity style={styles.historyContainer}>
        <Text style={styles.historyText}>History</Text>
        <Feather name="chevron-right" size={16} color="#030B00" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FDD65D",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginHorizontal: 12,
    marginTop: 2,
    fontFamily: "Inter_400Regular",
  },
  balanceLabel: {
    fontSize: 13,
    color: "#887337",
    fontWeight: "600",
  },

  balanceAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#030B00",
    marginTop: 5,
    fontFamily: "Inter_700Bold",
  },
  historyContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  historyText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#030B00",
    fontFamily: " Inter_400Regular",
  },
});
