export const requestOtp = async (name: string, phone: string) => {

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        otp: "12345",
        message: "OTP sent"
      })
    },1000)
  })

}

export const verifyOtp = async (phone:string, otp:string) => {

  return new Promise((resolve,reject) => {

    setTimeout(()=>{

      if(otp === "12345"){
        resolve({success:true})
      }else{
        reject({message:"Invalid OTP"})
      }

    },1000)

  })

}