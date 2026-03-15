import { ScrollView, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import TrendCard from "./TrendCard";

// ✅ Use require() for local image to avoid RCTImageView null
const food = require("../assets/images/coloryhivimgs/dishon.png");
const Fashon = require("../assets/images/coloryhivimgs/fashon.png");
const Eveon = require("../assets/images/coloryhivimgs/evenon.png");

type TrendItem = {
  id: string;
  title: string;
  subtitle: string;
  image: any; // Local image or URL
  buttonText?: string;
  link: string;
};

export default function TrendList() {
  const [trends, setTrends] = useState<TrendItem[]>([]);

  useEffect(() => {
    const fetchDummyData = () => {
      setTimeout(() => {
        const dummyData: TrendItem[] = [
          {
            id: "1",
            title: "Fresh Salads",
            subtitle: "Eat smart — subscribe or order fresh in minute",
            image: food, // ✅ local image
            buttonText: "Start Your Meal Journey",
            link: "/meal/1",
          },
          {
            id: "2",
            title: "Delicious Smoothies",
            subtitle: "Healthy drinks delivered fast",
            image: Fashon, // ✅ local image
            buttonText: "Start Your fashion Journey",
            link: "/meal/2",
          },
          {
            id: "3",
            title: "Tasty Sandwiches",
            subtitle: "Fresh and crunchy, ready to eat",
            image: Eveon, // ✅ local image
            buttonText: "Start Your event Journey",
            link: "/meal/3",
          },
        ];
        setTrends(dummyData);
      }, 1000);
    };

    fetchDummyData();
  }, []);

  return (
    <ScrollView style={styles.container}>
      {trends.map((item) => (
        <TrendCard
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          image={item.image}
          buttonText={item.buttonText}
          link={item.link}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});