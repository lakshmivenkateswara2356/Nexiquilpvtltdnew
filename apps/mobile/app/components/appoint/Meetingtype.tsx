import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import { Phone, Video, Home } from "lucide-react-native";

type Props = {
  meetingType: string | null;
  setMeetingType: (type: string) => void;
};

export default function MeetingType({ meetingType, setMeetingType }: Props) {
  const types = ["phone", "virtual", "inPerson"];

  const getIcon = (type: string, active: boolean) => {
    const color = active ? "#fff" : "#333";

    switch (type) {
      case "phone":
        return <Phone size={18} color={color} />;
      case "virtual":
        return <Video size={18} color={color} />;
      case "inPerson":
        return <Home size={18} color={color} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Meeting Type</Text>

      <View style={styles.row}>
        {types.map((type) => {
          const isSelected = meetingType === type;

          return (
            <TouchableOpacity
              key={type}
              onPress={() => setMeetingType(type)}
              style={[styles.box, isSelected && styles.selected]}
              activeOpacity={0.8}
            >
              <View style={styles.innerRow}>
                {getIcon(type, isSelected)}

                <Text
                  style={
                    isSelected ? styles.textSelected : styles.text
                  }
                >
                  {type === "inPerson"
                    ? "In Person"
                    : type.charAt(0).toUpperCase() + type.slice(1)}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-around",
  },

  box: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#eee",
    gap: 6,
  },

  selected: {
    backgroundColor: "#2F7FB5",
  },

  innerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  text: {
    color: "#333",
    fontSize: 12,
  },

  textSelected: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
});