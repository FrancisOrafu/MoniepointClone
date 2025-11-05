import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BalanceCard from "../components/BalanceCard";
import BannerSection from "../components/BannerSection";
import FooterSection from "../components/FooterSection";
import Header from "../components/Header";
import PaymentSection from "../components/PaymentSection";
import RecentTransactions from "../components/RecentTransactions";
import ReferalBalance from "../components/ReferalBalance";
import Reports from "../components/Reports";
import SpendingTrend from "../components/SpendingTrend";
import SuggestedForYou from "../components/SuggestedForYou";
import UserInfo from "../components/UserInfo";

SplashScreen.preventAutoHideAsync();

export default function Index() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent={true} />
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        {/* ScrollView wraps everything */}
        <ScrollView
          style={styles.scrollWrapper}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          <View style={styles.background}>
            <Header />
            <UserInfo />
            <BalanceCard />
            <RecentTransactions />
          </View>

          <ReferalBalance />
          <PaymentSection />
          <BannerSection />
          <Reports />
          <SuggestedForYou />
          <SpendingTrend />
        </ScrollView>
        <FooterSection />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000E28",
  },
  background: {
    backgroundColor: "#0F1932",
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    paddingBottom: 20,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#000E28",
  },
  scrollWrapper: {
    flex: 1,
    backgroundColor: "#000E28",
  },
});
