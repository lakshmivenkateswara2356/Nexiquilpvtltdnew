import React, { memo } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";
import { BlurView } from "expo-blur";
import { Ionicons, MaterialIcons, Feather } from "@expo/vector-icons";

/* ================= MAIN SCREEN ================= */

export default function TestScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: "#000", justifyContent: "center" }}>
      <BusinessProfileCard
        profile={{
          businessName: "Apollo Clinic",
          ownerName: "Dr. Sharma",
          rating: 4.5,
          reviews: 120,
          bookings: 300,
          experience: "5 yrs",
          response: "Fast",
          active: true,
          services: {
            phone: true,
            virtual: true,
            inPerson: true,
          },
        }}
      />
    </View>
  );
}

/* ================= CARD COMPONENT ================= */

type Profile = {
  businessName?: string;
  ownerName?: string;
  image?: string;
  rating?: number;
  reviews?: number;
  bookings?: number;
  experience?: string;
  response?: string;
  active?: boolean;
  services?: {
    phone?: boolean;
    virtual?: boolean;
    inPerson?: boolean;
  };
};

function BusinessProfileCard({ profile }: { profile?: Profile }) {
  if (!profile) return null;

  const services = profile.services || {};

  return (
    <View style={styles.wrapper}>
      <BlurView intensity={60} tint="light" style={styles.card}>
        
        <View style={styles.avatarWrapper}>
          
          <View
            style={[
              styles.statusDot,
              { backgroundColor: profile.active ? "green" : "red" },
            ]}
          />
        </View>
 
 <View style={styles.alignments}>
        <Image
            source={{
              uri: profile.image || "https://via.placeholder.com/200",
            }}
            style={styles.avatar}
          />

        <Text style={styles.title}>
          {profile.businessName || "Business Name"}
        </Text>
         <View style={styles.ownerRow}>
          <Text style={styles.owner}>
            {profile.ownerName || "Owner"}
          </Text>
          <MaterialIcons name="verified" size={16} color="white" />
        </View>
         <View style={styles.ratingRow}>
          <Text style={styles.rating}>
            {profile.rating ?? 0}
          </Text>
          <Text style={styles.reviews}>
            ({profile.reviews ?? 0} Reviews)
          </Text>
        </View>

</View>
       

       
        <View style={styles.servicesRow}>
          {services.phone && (
            <ServiceBox icon={<Feather name="phone" size={16} />} label="Phone" />
          )}
          {services.virtual && (
            <ServiceBox icon={<Ionicons name="videocam-outline" size={16} />} label="Virtual" />
          )}
          {services.inPerson && (
            <ServiceBox icon={<Feather name="user" size={16} />} label="In-person" />
          )}
        </View>

        <View style={styles.stats}>
          <Stat icon={<Feather name="calendar" size={16} />} value={profile.bookings ?? 0} label="Bookings" />
          <Stat icon={<Feather name="clock" size={16} />} value={profile.experience || "-"} label="Experience" />
          <Stat icon={<Feather name="zap" size={16} />} value={profile.response || "-"} label="Response" />
        </View>

        <View style={styles.activeRow}>
          <View
            style={[
              styles.smallDot,
              { backgroundColor: profile.active ? "green" : "red" },
            ]}
          />
          <Text style={styles.activeText}>
            {profile.active ? "Active Now" : "Offline"}
          </Text>
        </View>

      </BlurView>
    </View>
  );
}

/* ================= SUB COMPONENTS ================= */

const ServiceBox = memo(({ icon, label }: any) => (
  <View style={styles.serviceBox}>
    {icon}
    <Text style={styles.serviceText}>{label}</Text>
  </View>
));

const Stat = memo(({ icon, value, label }: any) => (
  <View style={styles.statBox}>
    {icon}
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
));

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
  },
  card: {
    width: "100%",
    borderRadius: 28,
    paddingTop: 70,
    paddingBottom: 20,
    paddingHorizontal: 15,
    alignItems: "center",
    overflow: "hidden",
    backgroundColor: "rgba(52,152,219,0.4)",
  },

  alignments :{
 display:"flex",
 flexDirection:"row",

  },
  avatarWrapper: {
    position: "absolute",
    top: -10,
    alignItems: "center",
  },
  avatar: {
    width: 87,
    height: 87,
    borderRadius: 55,
    borderWidth: 4,
    borderColor: "#fff",
  },
  statusDot: {
    position: "absolute",
    bottom: 5,
    right: 5,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#fff",
  },
  title: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: -20,
  },
  ownerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
  },
  owner: {
    color: "#fff",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 5,
    marginTop: 5,
  },
  rating: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
  },
  reviews: {
    color: "#fff",
    fontSize: 12,
  },
  servicesRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  serviceBox: {
    backgroundColor: "#fff",
    width: 60,
    height: 60,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceText: {
    fontSize: 10,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 15,
    backgroundColor: "rgba(255,255,255,0.6)",
    borderRadius: 16,
    paddingVertical: 10,
  },
  statBox: {
    alignItems: "center",
  },
  statValue: {
    fontWeight: "bold",
    fontSize: 12,
  },
  statLabel: {
    fontSize: 10,
  },
  activeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 5,
  },
  smallDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeText: {
    color: "#fff",
    fontSize: 12,
  },
});