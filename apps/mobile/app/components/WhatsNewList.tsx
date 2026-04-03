import { FlatList, StyleSheet } from "react-native"
import { useEffect, useState } from "react"
import WhatsNewCard from "./WhatsNewCard"

const localImage = require("../assets/images/coloryhivimgs/dishon.png")

type Item = {
id: string
title: string
subtitle?: string
image: string | any
link: string
}

export default function WhatsNewList(){

const [data,setData] = useState<Item[]>([])

useEffect(()=>{

const dummyData: Item[] = [

{
id:"1",
title:"Healthy Breakfast Meals",
subtitle:"Start your day with healthy food",
image:localImage,
link:"/meal/1"
},

{
id:"2",
title:"Fresh Fruit Smoothies",
subtitle:"Cold smoothies delivered fast",
image:"https://images.unsplash.com/photo-1497534446932-c925b458314e",
link:"/meal/2"
},

{
id:"3",
title:"Organic Veggie Bowls",
subtitle:"Fresh bowls for a balanced diet",
image:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
link:"/meal/3"
}

]

setData(dummyData)

},[])

return(

<FlatList
data={data}
horizontal
showsHorizontalScrollIndicator={false}
contentContainerStyle={styles.container}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(

<WhatsNewCard
title={item.title}
subtitle={item.subtitle}
image={item.image}
link={item.link}
/>

)}
/>

)

}

const styles = StyleSheet.create({

container:{
paddingHorizontal:20
}

})