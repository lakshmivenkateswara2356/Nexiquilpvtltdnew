import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function PaymentDetailsScreen() {
  const { bookingData } = useLocalSearchParams();

  const {
    service,
    profile,
    booking,
  } = JSON.parse(bookingData as string);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [coupon, setCoupon] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState("card");

  const price = service?.price || 1500;

  const formatTime = (dateString: string) => {
  return new Date(dateString).toLocaleTimeString(
    "en-IN",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }
  );
};

  const discount = useMemo(() => {
    if (coupon.toUpperCase() === "SAVE20")
      return 20;

    if (coupon.toUpperCase() === "WELCOME50")
      return 50;

    return 0;
  }, [coupon]);

  const total = price - discount;

  const handlePlaceOrder = () => {
    if (!firstName) {
      Alert.alert(
        "Validation",
        "First Name required"
      );
      return;
    }

    const payload = {
      service,
      profile,
      booking,
      customer: {
        firstName,
        lastName,
        email,
        phone,
      },
      paymentMethod,
      total,
    };

    router.push({
  pathname: "/booking-confirm",
  params: {
    bookingData: JSON.stringify(payload),
  },
});
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>
        Payment Details
      </Text>

      {/* Customer Information */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Customer Information
        </Text>

        <TextInput
          placeholder="First Name"
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
        />

        <TextInput
          placeholder="Last Name"
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
        />

        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Phone Number"
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      {/* Payment Methods */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Select Payment Method
        </Text>

        {[
          "Google Pay",
          "PhonePe",
          "Card",
          "Cash On Delivery",
        ].map((method) => (
          <TouchableOpacity
            key={method}
            onPress={() =>
              setPaymentMethod(method)
            }
            style={[
              styles.paymentItem,
              paymentMethod === method &&
                styles.paymentSelected,
            ]}
          >
            <Text
              style={[
                styles.paymentText,
                paymentMethod === method && {
                  color: "#fff",
                },
              ]}
            >
              {method}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Booking Summary */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Booking Summary
        </Text>

        <Text style={styles.label}>
          Service
        </Text>

        <Text style={styles.value}>
          {service?.title}
        </Text>

        <Text style={styles.label}>
          Date & Time
        </Text>

        <Text style={styles.value}>
          {new Date(
            booking.date
          ).toDateString()}
        </Text>

        <Text style={styles.value}>
  {booking?.slot?.startTime &&
  booking?.slot?.endTime
    ? `${formatTime(
        booking.slot.startTime
      )} - ${formatTime(
        booking.slot.endTime
      )}`
    : "No Slot Selected"}
</Text>

        <Text style={styles.label}>
          Meeting Type
        </Text>

        <Text style={styles.value}>
          {booking.meetingType}
        </Text>
      </View>

      {/* Coupon */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Coupon Code
        </Text>

        <TextInput
          placeholder="Enter Coupon"
          style={styles.input}
          value={coupon}
          onChangeText={setCoupon}
        />

        {discount > 0 && (
          <Text style={styles.discount}>
            Discount Applied ₹{discount}
          </Text>
        )}
      </View>

      {/* Amount */}

      <View style={styles.card}>
        <View style={styles.row}>
          <Text>Consultation Fee</Text>

          <Text>₹{price}</Text>
        </View>

        <View style={styles.row}>
          <Text>Discount</Text>

          <Text>- ₹{discount}</Text>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalText}>
            Total
          </Text>

          <Text style={styles.totalText}>
            ₹{total}
          </Text>
        </View>
      </View>

      {/* Button */}

      <TouchableOpacity
        style={styles.placeOrderButton}
        onPress={handlePlaceOrder}
      >
        <Text style={styles.placeOrderText}>
          Place Order ₹{total}
        </Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6F8",
    marginTop:30,
  },

  heading: {
    fontSize: 22,
    fontWeight: "700",
    margin: 16,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 12,
  },

  paymentItem: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
  },

  paymentSelected: {
    backgroundColor: "#2F8CC8",
    borderColor: "#2F8CC8",
  },

  paymentText: {
    fontWeight: "600",
  },

  label: {
    color: "#777",
    marginTop: 10,
  },

  value: {
    fontWeight: "600",
    marginTop: 3,
  },

  discount: {
    color: "green",
    fontWeight: "600",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
    paddingTop: 10,
  },

  totalText: {
    fontSize: 18,
    fontWeight: "700",
  },

  placeOrderButton: {
    backgroundColor: "#000",
    marginHorizontal: 16,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },

  placeOrderText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});