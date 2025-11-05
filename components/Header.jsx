import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.userInfo}>
        <Image
          source={require("../assets/images/profile.png")}
          style={styles.avatar}
        />
        <TouchableOpacity style={styles.levelButton}>
          <Text style={styles.levelText}>LVL 1</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.headerIcons}>
        <Image
          source={require("../assets/images/notification.png")}
          style={styles.icons}
        />
        <Image
          source={require("../assets/images/network.png")}
          style={styles.icon}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 8,
  },

  levelButton: {
    alignSelf: "flex-start",
    backgroundColor: "#40251A",
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRadius: 3,
    marginTop: 20,
    // marginRight: 40,
  },
  levelText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#C4A252",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 60,
    height: 60,
    // marginRight: 10,
  },
  icons: {
    width: 50,
    height: 40,
    marginBottom: 10,
  },
  icon: {
    width: 50,
    height: 40,
    marginTop: 20,
    marginBottom: 10,
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
});
