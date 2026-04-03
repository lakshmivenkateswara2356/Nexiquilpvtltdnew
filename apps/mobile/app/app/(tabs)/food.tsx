import { View, ScrollView } from "react-native";
import { useState } from "react";

import HeroSection from "../../components/Foodpage/HeroSection";
import ToggleTabs from "../../components/Foodpage/ToggleTabs";
import SubscriptionScreen from "../../components/Foodpage/SubscriptionCard";
import InstantOrderScreen from "../../components/Foodpage/InstantOrderScreen";

import { subscriptionPlans } from "../../constants/dummyMeals";

export default function FoodScreen() {
  const [activeTab, setActiveTab] = useState("subscription");

  return (
    <View style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <HeroSection/>

        <ToggleTabs active={activeTab} setActive={setActiveTab} />

        {activeTab === "subscription" &&
          subscriptionPlans.map((plan) => (
            <SubscriptionScreen key={plan.id} plan={plan} />
          ))}

        {activeTab === "instant" && <InstantOrderScreen />}

      </ScrollView>
    </View>
  );
}