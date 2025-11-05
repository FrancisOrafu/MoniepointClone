import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function UserInfo() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <Text style={styles.iconText}>M</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.name} numberOfLines={1}>
            FRANCIS CHUKWU...
          </Text>

          <View style={styles.divider} />

          <Text style={styles.number}>8145548314</Text>
        </View>

        <TouchableOpacity>
          <Image
            source={require("../assets/images/dropdown.png")}
            style={styles.dropdownIcon}
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.copyWrapper}>
        <Image
          source={require("../assets/images/copy.png")}
          style={styles.copyIcon}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
  },

  container: {
    flexDirection: "row",
    alignItems: "center",
    // backgroundColor: "#0C1633",
    borderWidth: 1,
    borderColor: "#2C3A57",
    borderRadius: 25,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flex: 1,
  },

  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#0060F1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  iconText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },

  textContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    color: "#F5FCFF",
    fontSize: 13,
    fontWeight: "600",
    marginRight: 6,
    maxWidth: 120,
  },

  divider: {
    width: 1,
    height: 20,
    backgroundColor: "#555",
    // marginHorizontal: 2,
  },
  number: {
    color: "#A8AEBD",
    fontSize: 12,
    marginLeft: 14,
  },

  dropdownIcon: {
    width: 30,
    height: 30,
    marginLeft: 8,
    resizeMode: "contain",
  },

  copyWrapper: {
    // marginLeft: 1,
    justifyContent: "center",
  },
  copyIcon: {
    width: 50,
    height: 90,
    resizeMode: "contain",
    paddingBottom: 30,
  },
});
