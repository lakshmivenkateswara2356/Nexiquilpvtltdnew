import React, { memo } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";
import { BlurView } from "expo-blur";
import {
  Ionicons,
  MaterialIcons,
  Feather,
} from "@expo/vector-icons";

/* ================= MAIN SCREEN ================= */

export default function TestScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#000",
        justifyContent: "center",
        paddingHorizontal: 12,
      }}
    >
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

/* ================= TYPES ================= */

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

/* ================= CARD ================= */

function BusinessProfileCard({
  profile,
}: {
  profile?: Profile;
}) {
  if (!profile) return null;

  const services = profile.services || {};

  return (
    <View style={styles.wrappere}>
      <BlurView
        intensity={60}
        tint="light"
        style={styles.card}
      >
        {/* ================= PROFILE ROW ================= */}

        <View style={styles.profileRow}>
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri:
                  profile.image ||
                  "https://via.placeholder.com/200",
              }}
              style={styles.avatar}
            />

            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor:
                    profile.active
                      ? "#00D26A"
                      : "#FF4D4F",
                },
              ]}
            />
          </View>

          <View style={styles.infoContainer}>
            <Text style={styles.title}>
              {profile.businessName ||
                "Business Name"}
            </Text>

            <View style={styles.ownerRow}>
              <Text style={styles.owner}>
                {profile.ownerName ||
                  "Owner"}
              </Text>

              <MaterialIcons
                name="verified"
                size={16}
                color="#fff"
              />
            </View>

            <View style={styles.ratingRow}>
              <Text style={styles.rating}>
                ⭐ {profile.rating ?? 0}
              </Text>

              <Text style={styles.reviews}>
                ({profile.reviews ?? 0} Reviews)
              </Text>
            </View>
          </View>
        </View>

        {/* ================= SERVICES ================= */}

        <View style={styles.servicesRow}>
          {services.phone && (
            <ServiceBox
              icon={
                <Feather
                  name="phone"
                  size={20}
                />
              }
              label="Phone"
            />
          )}

          {services.virtual && (
            <ServiceBox
              icon={
                <Ionicons
                  name="videocam-outline"
                  size={22}
                />
              }
              label="Virtual"
            />
          )}

          {services.inPerson && (
            <ServiceBox
              icon={
                <Feather
                  name="user"
                  size={22}
                />
              }
              label="In-Person"
            />
          )}
        </View>

        {/* ================= STATS ================= */}

        <View style={styles.stats}>
          <Stat
            icon={
              <Feather
                name="calendar"
                size={16}
              />
            }
            value={
              profile.bookings ?? 0
            }
            label="Bookings"
          />

          <Stat
            icon={
              <Feather
                name="clock"
                size={16}
              />
            }
            value={
              profile.experience ||
              "-"
            }
            label="Experience"
          />

          <Stat
            icon={
              <Feather
                name="zap"
                size={16}
              />
            }
            value={
              profile.response || "-"
            }
            label="Response"
          />
        </View>

        {/* ================= ACTIVE ================= */}

        <View style={styles.activeRow}>
          <View
            style={[
              styles.smallDot,
              {
                backgroundColor:
                  profile.active
                    ? "#00D26A"
                    : "#FF4D4F",
              },
            ]}
          />

          <Text style={styles.activeText}>
            {profile.active
              ? "Active Now"
              : "Offline"}
          </Text>
        </View>
      </BlurView>
    </View>
  );
}

/* ================= SERVICE BOX ================= */

const ServiceBox = memo(
  ({ icon, label }: any) => (
    <View style={styles.serviceBox}>
      {icon}
      
    </View>
  )
);

/* ================= STATS ================= */

const Stat = memo(
  ({ icon, value, label }: any) => (
    <View style={styles.statBox}>
      <Text style={styles.statLabel}>
        {label}
      </Text>

      <Text style={styles.statValue}>
        {value}
      </Text>

     
    </View>
  )
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  wrappere: {
    alignItems: "center",
   width:"100%",
  backgroundColor:"white",
    
  },

  card: {
    width: "100%",
    borderRadius: 28,
    padding: 14,
    marginTop:-90,
    overflow: "hidden",
    backgroundColor:
      "rgba(52,152,219,0.4)",
      marginBottom:70,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatarContainer: {
    position: "relative",
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 45,
    borderWidth: 4,
    borderColor: "#fff",
  },

  statusDot: {
    position: "absolute",
    right: 4,
    bottom: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#fff",
  },

  infoContainer: {
    flex: 1,
    marginLeft: 15,
  },

  title: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },

  ownerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },

  owner: {
    color: "#fff",
    fontSize: 11,
    marginRight: 5,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
  },

  rating: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  reviews: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 6,
  },

  servicesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 7,
  },

  serviceBox: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
   
    paddingVertical: 3,
    marginHorizontal: 7,
    alignItems: "center",
  },

  serviceText: {
    marginTop: 3,
    fontSize: 10,
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 8,
    backgroundColor:
      "rgba(255,255,255,0.6)",
    borderRadius: 16,
    paddingVertical: 7,
  },

  statBox: {
    alignItems: "center",
  },

  statValue: {
    fontWeight: "700",
    marginTop: 4,
    fontSize:12,
  },

  statLabel: {
    fontSize: 10,
    marginTop: 2,
  },

  activeRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  smallDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  activeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "600",
  },
});