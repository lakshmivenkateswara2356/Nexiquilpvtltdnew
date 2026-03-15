import { useState } from "react";
import { loginEmail } from "../../auth/services/authApi";

export default function EmailLogin({setScreen}:any){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const login = async()=>{

await loginEmail(email,password)

}

return(

<div className="space-y-4">

<input
placeholder="Enter your email address"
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
onClick={login}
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
Don’t have any account?
<span
onClick={()=>setScreen("register")}
className="text-red-500 ml-1 cursor-pointer"
>
Sign Up
</span>
</p>

</div>

)
}