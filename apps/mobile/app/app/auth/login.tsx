import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image
} from "react-native";

import { useState } from "react";
import { router } from "expo-router";
import { requestOtp } from "../services/authService";

import BgImage from "@/assets/images/coloryhivimgs/loginbackgrounfrm.png";
import Logo from "@/assets/images/coloryhivimgs/calorylogo.png";

export default function Login() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  // Handle OTP request
  const handleOtp = async () => {
    if (!name || !phone) {
      alert("Enter details");
      return;
    }

    if (loading || timer > 0) return; // prevent multiple clicks

    setLoading(true);

    try {
      const res: any = await requestOtp(name, phone);

      if (res.success) {
        router.push({
          pathname: "/auth/otp",
          params: { phone },
        });

        // Start a 30s grace period
        setTimer(30);
        const interval = setInterval(() => {
          setTimer(prev => {
            if (prev <= 1) {
              clearInterval(interval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        alert(res.message || "Failed to send OTP");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={BgImage}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {/* LOGO AT TOP */}
        <Image source={Logo} style={styles.logo} />

        <View style={styles.formContainer}>
          <Text style={styles.title}>Sign In</Text>

          {/* NAME FIELD */}
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor="#c0c0c0"
            value={name}
            onChangeText={setName}
          />

          {/* PHONE FIELD */}
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter phone number"
            keyboardType="numeric"
            placeholderTextColor="#c0c0c0"
            value={phone}
            onChangeText={setPhone}
          />

          <TouchableOpacity
            style={[
              styles.btn,
              (loading || timer > 0) && { opacity: 0.6 } // visually show disabled
            ]}
            onPress={handleOtp}
            disabled={loading || timer > 0}
          >
            <Text style={styles.btnText}>
              {loading
                ? "Sending..."
                : timer > 0
                ? `Wait ${timer}s`
                : "Get OTP"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, paddingHorizontal: 20, paddingTop: 80 },
  logo: { width: 260, height: 110, resizeMode: "contain", alignSelf: "center", marginBottom: 50 },
  formContainer: {},
  title: { fontSize: 21, color: "#ffffff", marginBottom: 30, textAlign: "left",  fontFamily: "montserrat-bold" },
  label: { color: "#f2f2f2", fontFamily: "montserrat-regular", marginBottom: 6, fontSize: 14 },
  input: { backgroundColor: "rgba(255,255,255,0.95)", padding: 15, borderRadius: 20,  fontFamily: "montserrat-regular", marginBottom: 20 },
  btn: { backgroundColor: "#3A8FC1", padding: 16, borderRadius: 20, alignItems: "center", marginTop: 10 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600", fontFamily: "montserrat-regular", },
});