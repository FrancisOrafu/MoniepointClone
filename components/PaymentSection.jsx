import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const paymentOptions = [
  {
    id: "1",
    title: "Transfer",
    icon: require("../assets/images/transfer.png"),
  },
  { id: "2", title: "Airtime", icon: require("../assets/images/airtime.png") },

  { id: "3", title: "Data", icon: require("../assets/images/data.png") },
  { id: "4", title: "Pay Bills", icon: require("../assets/images/bills.png") },
];

export default function PaymentSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Make Payment</Text>

      <View style={styles.grid}>
        {paymentOptions.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card}>
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.label}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    marginTop: 15,
    paddingVertical: 15,
    paddingHorizontal: 10,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4D586E",
    marginBottom: 12,
    marginLeft: 5,
    fontFamily: "Inter_500Medium",
  },

  grid: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 5,
  },

  card: {
    alignItems: "center",
    justifyContent: "center",
    width: 70,
    backgroundColor: "#0F1932",
    borderRadius: 6,
    paddingVertical: 2,
  },

  icon: {
    width: 80,
    height: 40,
    marginBottom: 6,
    // resizeMode: "contain",
  },

  label: {
    fontSize: 12,
    fontWeight: "500",
    color: "#687287",
    textAlign: "center",
    marginBottom: 10,
    marginTop: 5,
    fontFamily: "Inter_700Bold",
  },
});
