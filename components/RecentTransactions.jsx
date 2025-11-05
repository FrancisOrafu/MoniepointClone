import { Ionicons } from "@expo/vector-icons";
import { FlatList, StyleSheet, Text, View } from "react-native";

const transactions = [
  {
    id: "1",
    prefix: "to",
    name: " FRANCIS CHUKWUDI ORAFU",
    subtitle: "Transfer",
    amount: "-₦2,500",
    type: "debit",
  },
  {
    id: "2",
    prefix: "to",
    name: "FRANCIS CHUKWUDI ORAFU",
    subtitle: "Transfer",
    amount: "-₦4,100",
    type: "debit",
  },
];

export default function RecentTransactions() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        <Text style={styles.seeMore}>See More</Text>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.transactionsItem}>
            <View style={styles.iconCircle}>
              <Ionicons name="arrow-up" size={20} color="#BAA847" />
            </View>

            <View style={styles.details}>
              <Text style={styles.title}>
                <Text style={styles.prefix}>{item.prefix} </Text>
                <Text style={styles.name}>{item.name}</Text>
              </Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>

            <View style={styles.rightSide}>
              <Text style={styles.amount}>{item.amount}</Text>
              <View
                style={[
                  styles.statusPill,
                  item.type === "debit" ? styles.debit : styles.credit,
                ]}
              >
                <Text style={styles.statusText}>
                  {item.type === "debit" ? "Debit" : "credit"}
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingBottom: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4D586E",
    marginBottom: 10,
  },

  seeMore: {
    fontSize: 14,
    fontWeight: "600",
    color: "#BAA847",
  },

  transactionsItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
  },

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#343633",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 2,
  },
  details: {
    // flex: 1,
    marginRight: 13,
    marginTop: 2,
  },
  name: {
    color: "#E3EBF7",
    fontWeight: "700",
    fontFamily: "Inter_500Medium",
  },

  prefix: {
    color: "#545F73",
  },
  subtitle: {
    fontSize: 12,
    color: "#545F73",
    marginTop: 2,
  },
  rightSide: {
    alignItems: "flex-end",
    marginTop: 2,
  },
  amount: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Inter_500Medium",
  },

  statusPill: {
    marginTop: 4,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  debit: {
    backgroundColor: "#381A28",
  },
  credit: {
    backgroundColor: "#1C5A2E",
  },

  statusText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#813B3D",
  },
});
