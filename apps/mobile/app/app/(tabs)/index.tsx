import { ScrollView, StyleSheet, View } from "react-native"

import HeroSection from "../../components/HeroSection"
import TrendList from "../../components/TrendList";
import ExploreTrendList from "../../components/ExploreTrendList"
import SectionTitle from "../../components/sectionTitle"
import DeliveryTracker from "../../components/DeliveryTracker"
import WhatsNewList from "@/components/WhatsNewList";

export default function Home() {

return(

<View style={{flex:1}}>

<ScrollView
style={styles.container}
showsVerticalScrollIndicator={false}
contentContainerStyle={{paddingBottom:120}}
>

<HeroSection/>
<SectionTitle title="Explore Our Trends"/>
<TrendList/>
{/* Explore Our Trends */}
<SectionTitle title="Explore Our Trends"/>
<ExploreTrendList/>
{/* What's New */}
<SectionTitle title="What's New"/>



<WhatsNewList/>



</ScrollView>

{/* STICKY DELIVERY WIDGET */}
<DeliveryTracker etaMinutes={5}/>

</View>

)

}

const styles = StyleSheet.create({
container:{
flex:1,
backgroundColor:"#f2f2f2"
},

row:{
paddingLeft:20,
paddingRight:10
}

})