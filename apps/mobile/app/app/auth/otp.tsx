import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image
} from "react-native";

import { useState, useRef } from "react";
import { useLocalSearchParams, router } from "expo-router";
import { verifyOtp } from "../services/authService";

import BgImage from "@/assets/images/coloryhivimgs/loginbackgrounfrm.png";
import Logo from "@/assets/images/coloryhivimgs/calorylogo.png";

export default function Otp() {
  const { phone } = useLocalSearchParams();

  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // ✅ new state

  const inputs = useRef<(TextInput | null)[]>([]);

  const updateOtp = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 4) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && otp[index] === "" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const finalOtp = otp.join("");

    if (loading) return; // prevent multiple taps
    setLoading(true);
    setError("");

    try {
      await verifyOtp(String(phone), finalOtp);
      router.replace("/(tabs)");
    } catch (err: any) {
      setError("Enter Correct OTP");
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
        {/* LOGO */}
        <Image source={Logo} style={styles.logo} />

        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>Enter your OTP</Text>

        <View style={styles.row}>
          {otp.map((item, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={styles.box}
              maxLength={1}
              keyboardType="numeric"
              value={item}
              onChangeText={(t) => updateOtp(t, index)}
              onKeyPress={({ nativeEvent }) =>
                handleKeyPress(nativeEvent.key, index)
              }
            />
          ))}
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          style={[styles.btn, loading && { opacity: 0.6 }]} // visually show disabled
          onPress={handleVerify}
          disabled={loading} // prevent multiple attempts
        >
          <Text style={styles.btnText}>
            {loading ? "Verifying..." : "Submit"}
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, paddingTop: 90, paddingHorizontal: 30 },
  logo: { width: 220, height: 80, resizeMode: "contain", alignSelf: "center", marginBottom: 70 },
  title: { fontSize: 21, color: "#fff", marginBottom: 30, fontFamily: "montserrat-bold", },
  subtitle: { fontSize: 15, color: "#E2E2E2", marginBottom: 10,  fontFamily: "montserrat-regular", },
  row: { flexDirection: "row", justifyContent: "center", marginBottom: 40 },
  box: { width: 69, height: 58, borderRadius: 20, backgroundColor: "#F1F1F1", marginHorizontal: 4, textAlign: "center", fontSize: 22, fontFamily: "montserrat-semibold" },
  btn: { height: 55, borderRadius: 20, justifyContent: "center", alignItems: "center", backgroundColor: "#3EA6E0" },
  btnText: { color: "#fff", fontSize: 16,  fontFamily: "montserrat-regular", },
  error: { color: "#ff4d4d", marginBottom: 15 }
});