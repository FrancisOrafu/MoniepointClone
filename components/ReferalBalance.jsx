import { Feather } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function ReferalBalance() {
  return (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <View style={styles.background}>
          <Image
            source={require("../assets/images/referal.png")}
            style={styles.image}
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.referalBalance}>Referrals Balance</Text>
          <Text style={styles.balanceAmount}>₦XX.XX</Text>
        </View>
      </View>

      {/* Right side (arrow) */}
      <TouchableOpacity>
        <Text style={styles.arrow}></Text>
        <Feather name="chevron-right" size={18} color="#887337" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0F1932",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginHorizontal: 12,
    marginTop: 25,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  background: {
    height: 60,
    width: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    height: 60,
    width: 70,
    resizeMode: "contain",
  },

  textContainer: {
    marginLeft: 10,
  },

  referalBalance: {
    fontSize: 13,
    color: "#4D586E",
    fontWeight: "400",
  },

  balanceAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 3,
    fontFamily: "Inter_500Medium",
  },
});
