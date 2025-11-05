import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function FooterSection() {
  return (
    <View style={styles.wrapper}>
      {/* <Svg
        height={80}
        width="100%"
        style={styles.svgBackground}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <Path
          d="
            M0,0 
            H100 
            V100 
            H0 
            Z 
            M50,0 
            C47,20 53,20 50,0
          "
          fill="#0F1932"
        />
      </Svg> */}

      <View style={styles.footer}>
        <TouchableOpacity style={styles.tab}>
          <Image
            source={require("../assets/images/homeicon.png")}
            style={styles.icon}
          />

          <Text style={[styles.label, { color: "#FFD75E", marginLeft: "10" }]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Image
            source={require("../assets/images/card.png")}
            style={styles.icon}
          />
          <Text style={[styles.label, { marginTop: 9 }]}>Cards</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.centerButton}>
          <Image
            source={require("../assets/images/floaticon.png")}
            style={styles.centerIcon}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Image
            source={require("../assets/images/savings.png")}
            style={styles.icon}
          />
          <Text style={[styles.label, { marginTop: 9 }]}>Savings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Image
            source={require("../assets/images/reward.png")}
            style={styles.icon}
          />
          <Text style={[styles.label, { marginTop: 9 }]}>Rewards</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  svgBackground: {
    position: "absolute",
    bottom: 0,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0F1932",
    elevation: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -3 },
    shadowRadius: 5,
    width: "100%",
    paddingVertical: 4,
    borderRadius: 70,

    // borderRadius: 80,
    // marginHorizontal: 10,
    // borderTopLeftRadius: 25,
    // borderTopRightRadius: 25,
    // paddingHorizontal: 25,
    // paddingTop: 10,
    // paddingBottom: 20,
    // position: "absolute",
    // width: "100%",
  },

  tab: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  icon: {
    width: 70,
    height: 50,
    // resizeMode: "contain",
  },

  label: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 3,
  },

  centerButton: {
    width: 60,
    height: 60,
    borderRadius: 32.5,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
    elevation: 6,
  },
  centerIcon: {
    width: 80,
    height: 80,
    marginBottom: 20,
    // resizeMode: "contain",
  },
});
