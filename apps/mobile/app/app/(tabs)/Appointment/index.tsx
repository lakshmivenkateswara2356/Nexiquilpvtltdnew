import { ScrollView } from "react-native"
import WhatsNewList from "@/components/WhatsNewList"
import AppointmentList from "../../../components/appoint/Appointmentlist"

export default function Home(){

return(

<ScrollView showsVerticalScrollIndicator={false}>

<WhatsNewList/>

<AppointmentList/>

</ScrollView>

)

}