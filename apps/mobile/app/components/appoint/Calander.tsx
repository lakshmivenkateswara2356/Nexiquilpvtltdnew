import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

type Props = {
  selectedDate: Date | null;
  setSelectedDate?: (date: Date) => void; // ✅ optional for safety
};

export default function Calendar({
  selectedDate,
  setSelectedDate,
}: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [view, setView] = useState<"month" | "week">("month");
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const getDaysInMonth = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

  const getStartDay = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const startOfWeek = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    d.setDate(d.getDate() - day);
    return d;
  };

  const changeMonth = (dir: "prev" | "next") => {
    if (view === "month") {
      setCurrentMonth(
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + (dir === "next" ? 1 : -1),
          1
        )
      );
    } else {
      setCurrentMonth(
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth(),
          currentMonth.getDate() + (dir === "next" ? 7 : -7)
        )
      );
    }
  };

  const handleSelectDate = (d: Date) => {
    if (typeof setSelectedDate === "function") {
      setSelectedDate(d);
    } else {
      console.error("❌ setSelectedDate is not passed from parent");
    }
  };

  const dates: (Date | null)[] = [];

  if (view === "month") {
    const totalDays = getDaysInMonth(currentMonth);
    const startDay = getStartDay(currentMonth);

    for (let i = 0; i < startDay; i++) dates.push(null);

    for (let i = 1; i <= totalDays; i++) {
      dates.push(
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth(),
          i
        )
      );
    }
  } else {
    const start = startOfWeek(currentMonth);
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      dates.push(d);
    }
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {currentMonth.toLocaleString("default", { month: "long" })}{" "}
          <Text style={styles.headerYear}>
            {currentMonth.getFullYear()}
          </Text>
        </Text>

        <View style={styles.headerControls}>
          <View style={styles.arrows}>
            <TouchableOpacity
              onPress={() => changeMonth("prev")}
              style={styles.arrowButton}
            >
              <Text>{"<"}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => changeMonth("next")}
              style={styles.arrowButton}
            >
              <Text>{">"}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.toggle}>
            <TouchableOpacity
              onPress={() => setView("month")}
              style={[
                styles.toggleButton,
                view === "month" && styles.toggleActive,
              ]}
            >
              <Text
                style={
                  view === "month"
                    ? styles.toggleTextActive
                    : styles.toggleText
                }
              >
                Month
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setView("week")}
              style={[
                styles.toggleButton,
                view === "week" && styles.toggleActive,
              ]}
            >
              <Text
                style={
                  view === "week"
                    ? styles.toggleTextActive
                    : styles.toggleText
                }
              >
                Week
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Days */}
      <View style={styles.daysRow}>
        {days.map((d) => (
          <Text key={d} style={styles.dayText}>
            {d}
          </Text>
        ))}
      </View>

      {/* Dates */}
      <View style={styles.datesGrid}>
        {dates.map((d, i) => {
          const isSelected =
            d &&
            selectedDate &&
            d.toDateString() === selectedDate.toDateString();

          const isPast = d && d < today;

          return (
            <TouchableOpacity
              key={i}
              disabled={isPast || !d}
              onPress={() => d && !isPast && handleSelectDate(d)}
              style={[
                styles.dateCell,
                isSelected && styles.dateSelected,
                isPast && styles.datePast,
              ]}
            >
              <Text
                style={[
                  styles.dateText,
                  isSelected && styles.dateTextSelected,
                  isPast && styles.dateTextPast,
                ]}
              >
                {d ? d.getDate() : ""}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.addNoteButton}>
        <Text style={styles.addNoteText}>+ Add a note...</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginVertical: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  headerTitle: { fontSize: 24, fontWeight: "700", color: "#333" },
  headerYear: { color: "#999", fontWeight: "400" },
  headerControls: { flexDirection: "row", alignItems: "center", gap: 10 },
  arrows: { flexDirection: "row", gap: 10 },
  arrowButton: { padding: 5 },
  toggle: { flexDirection: "row", backgroundColor: "#ddd", borderRadius: 20 },
  toggleButton: { paddingVertical: 5, paddingHorizontal: 12, borderRadius: 20 },
  toggleActive: { backgroundColor: "#999" },
  toggleText: { fontSize: 12, color: "#555" },
  toggleTextActive: { color: "#fff", fontWeight: "700" },
  daysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  dayText: {
    fontSize: 10,
    color: "#888",
    width: width / 7,
    textAlign: "center",
  },
  datesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  dateCell: {
    width: width / 7 - 5,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginVertical: 2,
    backgroundColor: "#f5f5f5",
  },
  dateSelected: { backgroundColor: "#2F7FB5" },
  datePast: { backgroundColor: "#eee" },
  dateText: { fontSize: 12, color: "#333" },
  dateTextSelected: { color: "#fff", fontWeight: "700" },
  dateTextPast: { color: "#aaa" },
  addNoteButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#000",
    borderRadius: 15,
    alignItems: "center",
  },
  addNoteText: { color: "#fff", fontSize: 12 },
});