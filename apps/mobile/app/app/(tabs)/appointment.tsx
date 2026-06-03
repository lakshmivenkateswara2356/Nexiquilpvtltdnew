import { ScrollView, View, StyleSheet } from "react-native";
import HeroSection from "../../components/appoint/Appointmentheros";
import AppointmentDetails from "../../components/appoint/Appointmentdetails";
import Topcomponent from "../../components/appoint/Topcomponent";
import ExploreServices from "../../components/appoint/Exploreeventscard";
import Chillcom from "../../components/appoint/Chillcom";
import Businessprofile from "../../components/appoint/Businessprofilemob";
import Tilecomp from "../../components/appoint/Tilecomp";
import Businesspage from "../../components/appoint/Businesspage"

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <HeroSection />

        <Topcomponent />
        <AppointmentDetails />

        {/* ✅ REMOVE navigation prop */}
        <ExploreServices />

        

        <Chillcom />      
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
  },
});