import { ScrollView, StyleSheet, View, Dimensions } from "react-native";
import { useEffect, useState } from "react";
import ExploreTrendCard from "./ExploreTrendCard";

const { width } = Dimensions.get("window");

// Local images
const localFood = require("../assets/images/coloryhivimgs/dishon.png");
const Foodone = require("../assets/images/coloryhivimgs/foodone.png");

type TrendItem = {
  id: string;
  title: string;
  subtitle?: string;
  image: string | any;
  link: string;
};

export default function ExploreTrendList() {
  const [trends, setTrends] = useState<TrendItem[]>([]);

  useEffect(() => {
    const dummyData: TrendItem[] = [
      {
        id: "1",
        title: "Fresh Salads",
        subtitle: "Eat smart — subscribe or order fresh in minutes",
        image: localFood,
        link: "/meal/1",
      },
      {
        id: "2",
        title: "Delicious Smoothies",
        subtitle: "Healthy drinks delivered fast",
        image: Foodone,
        link: "/meal/2",
      },
      {
        id: "3",
        title: "Tasty Sandwiches",
        subtitle: "Fresh and crunchy, ready to eat",
        image: localFood,
        link: "/meal/3",
      },
    ];

    setTrends(dummyData);
  }, []);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {trends.map((item) => (
        <View key={item.id} style={styles.cardWrapper}>
          <ExploreTrendCard
            title={item.title}
            subtitle={item.subtitle}
            image={item.image}
            link={item.link}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },

  cardWrapper: {
    width: width * 0.91, // card width for horizontal scroll
    marginRight: 13,
  },
});