import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { CheckCircle } from "lucide-react-native";

interface Props {
  plans: any[];
  selected: any;
  setSelected: (plan: any) => void;
}

export default function PricingPlans({
  plans = [],
  selected,
  setSelected,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Select Pricing Package
        </Text>

        <Text style={styles.subTitle}>
          {plans.length} Plans Available
        </Text>
      </View>

      {plans.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No pricing plans available
          </Text>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={
            styles.cardsContainer
          }
        >
          {plans.map(
            (plan: any, index: number) => {
              const isSelected =
                selected?.pricingOptionId ===
                plan.pricingOptionId;

              return (
                <TouchableOpacity
                  key={
                    plan.pricingOptionId ||
                    index
                  }
                  activeOpacity={0.9}
                  onPress={() =>
                    setSelected(plan)
                  }
                  style={[
                    styles.card,
                    isSelected &&
                      styles.selectedCard,
                  ]}
                >
                  {index === 1 && (
                    <View style={styles.badge}>
                      <Text
                        style={
                          styles.badgeText
                        }
                      >
                        BEST VALUE
                      </Text>
                    </View>
                  )}

                  <Text
                    style={[
                      styles.planTitle,
                      isSelected &&
                        styles.whiteText,
                    ]}
                  >
                    {plan.displayName}
                  </Text>

                  <Text
                    style={[
                      styles.description,
                      isSelected &&
                        styles.selectedDescription,
                    ]}
                  >
                    {plan.description}
                  </Text>

                  <View
                    style={
                      styles.priceContainer
                    }
                  >
                    <Text
                      style={[
                        styles.price,
                        isSelected &&
                          styles.whiteText,
                      ]}
                    >
                      ₹{plan.price}
                    </Text>

                    <Text
                      style={[
                        styles.packageText,
                        isSelected &&
                          styles.packageSelected,
                      ]}
                    >
                      /package
                    </Text>
                  </View>

                  <View
                    style={styles.features}
                  >
                    <FeatureItem
                      text={`${plan.durationMinutes} Minutes Session`}
                      selected={
                        isSelected
                      }
                    />

                    <FeatureItem
                      text={`${plan.sessionsPerBooking} Sessions Included`}
                      selected={
                        isSelected
                      }
                    />

                    <FeatureItem
                      text="Professional Guided Training"
                      selected={
                        isSelected
                      }
                    />
                  </View>

                  <View
                    style={[
                      styles.button,
                      isSelected
                        ? styles.selectedButton
                        : styles.normalButton,
                    ]}
                  >
                    <Text
                      style={[
                        styles.buttonText,
                        isSelected &&
                          styles.selectedButtonText,
                      ]}
                    >
                      {isSelected
                        ? "Selected"
                        : `Select ${plan.displayName}`}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }
          )}
        </ScrollView>
      )}
    </View>
  );
}

function FeatureItem({
  text,
  selected,
}: {
  text: string;
  selected: boolean;
}) {
  return (
    <View style={styles.featureRow}>
      <CheckCircle
        size={16}
        color={
          selected
            ? "#FFFFFF"
            : "#243B93"
        }
      />

      <Text
        style={[
          styles.featureText,
          selected &&
            styles.featureTextSelected,
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 16,
    marginVertical: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1B2B4B",
  },

  subTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: "#243B93",
  },

  emptyContainer: {
    paddingVertical: 40,
    alignItems: "center",
  },

  emptyText: {
    color: "#6B7280",
    fontSize: 14,
  },

  cardsContainer: {
    paddingBottom: 10,
  },

  card: {
    width: 280,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 10,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  selectedCard: {
    backgroundColor: "#2f7fb5",
    borderColor: "#243B93",
  },

  badge: {
    position: "absolute",
    top: -12,
    alignSelf: "center",
    backgroundColor: "#2f7fb5",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  planTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1B2B4B",
  },

  whiteText: {
    color: "#FFFFFF",
  },

  description: {
    marginTop: 4,
    fontSize: 10,
    color: "#6B7280",
    lineHeight: 18,
  },

  selectedDescription: {
    color: "rgba(255,255,255,0.85)",
  },

  priceContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 7,
  },

  price: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1B2B4B",
  },

  packageText: {
    marginLeft: 4,
    marginBottom: 4,
    fontSize: 11,
    color: "#6B7280",
  },

  packageSelected: {
    color: "rgba(255,255,255,0.75)",
  },

  features: {
    marginTop: 11,
  },

  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  featureText: {
    marginLeft: 8,
    fontSize: 10,
    color: "#374151",
  },

  featureTextSelected: {
    color: "#FFFFFF",
  },

  button: {
    marginTop: 9,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: "center",
  },

  normalButton: {
    backgroundColor: "#EEF2FF",
  },

  selectedButton: {
    backgroundColor: "#FFFFFF",
  },

  buttonText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#000",
  },

  selectedButtonText: {
    color: "#000",
  },
});