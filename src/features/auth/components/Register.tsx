import { useState } from "react";
import { registerUser } from "../../auth/services/authApi";

export default function Register({setScreen}:any){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const register = async ()=>{

await registerUser({
name,
email,
password
})

}

return(

<div className="space-y-4">

<input
placeholder="Enter your name"
className="w-full p-3 rounded-lg bg-gray-100"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Enter your email"
className="w-full p-3 rounded-lg bg-gray-100"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Enter your password"
className="w-full p-3 rounded-lg bg-gray-100"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={register}
className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg"
>
Sign In
</button>

<div className="flex gap-4">

<button className="flex-1 border p-2 rounded-lg bg-white">
Google
</button>

<button
onClick={()=>setScreen("phone")}
className="flex-1 border p-2 rounded-lg bg-white"
>
Phone
</button>

</div>

<p className="text-center text-sm">
Already have an account?
<span
onClick={()=>setScreen("email")}
className="text-red-500 ml-1 cursor-pointer"
>
Sign In
</span>
</p>

</div>

)
}