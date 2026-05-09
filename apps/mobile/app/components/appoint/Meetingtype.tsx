import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
  meetingType: string | null;
  setMeetingType: (type: string) => void;
};

export default function MeetingType({ meetingType, setMeetingType }: Props) {
  const types = ["phone", "virtual", "inPerson"];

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
            >
              <Text style={isSelected ? styles.textSelected : styles.text}>
                {type}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 10, backgroundColor: "#fff", padding: 15, borderRadius: 15 },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-around" },
  box: { padding: 10, borderRadius: 10, backgroundColor: "#eee" },
  selected: { backgroundColor: "#2F7FB5" },
  text: { color: "#333" },
  textSelected: { color: "#fff", fontWeight: "700" },
});