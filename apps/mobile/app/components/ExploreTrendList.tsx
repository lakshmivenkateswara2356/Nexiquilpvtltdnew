import { ScrollView, StyleSheet, View } from "react-native"
import { useEffect, useState } from "react"
import ExploreTrendCard from "./ExploreTrendCard"

// Local dummy image
const localFood = require("../assets/images/coloryhivimgs/dishon.png");
const Foodone = require("../assets/images/coloryhivimgs/foodone.png");

type TrendItem = {
  id: string
  title: string
  subtitle?: string
  image: string | any
  buttonText?: string
  link: string
}

export default function ExploreTrendList(){
  const [trends, setTrends] = useState<TrendItem[]>([])

  useEffect(()=>{
    const fetchDummyData = () => {
      setTimeout(()=>{
        const dummyData: TrendItem[] = [
          {
            id:"1",
            title:"Fresh Salads",
            subtitle:"Eat smart — subscribe or order fresh in minutes",
            image: localFood,
            buttonText:"Order Now",
            link:"/meal/1"
          },
          {
            id:"2",
            title:"Delicious Smoothies",
            subtitle:"Healthy drinks delivered fast",
            image: Foodone,
            buttonText:"Get Smoothie",
            link:"/meal/2"
          },
          {
            id:"3",
            title:"Tasty Sandwiches",
            subtitle:"Fresh and crunchy, ready to eat",
            image: localFood,
            buttonText:"Buy Sandwich",
            link:"/meal/3"
          },
        ]
        setTrends(dummyData)
      },1000)
    }

    fetchDummyData()
  },[])

  return(
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false} // hide scrollbar
      contentContainerStyle={styles.container}
    >
      {trends.map(item=>(
        <View key={item.id} style={{ marginRight: 16 }}> {/* spacing between cards */}
          <ExploreTrendCard
            title={item.title}
            subtitle={item.subtitle}
            image={item.image}
            buttonText={item.buttonText}
            link={item.link}
          />
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container:{
    paddingHorizontal: 16,
    paddingVertical: 10,
  }
})