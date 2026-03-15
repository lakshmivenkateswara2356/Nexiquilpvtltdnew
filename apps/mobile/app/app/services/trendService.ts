import Foodimg from "@/assets/images/coloryhivimgs/dishon.png";


export const getTrends = async () => {
  

  await new Promise((res)=>setTimeout(res,500))

  return [
    {
      id:"1",
      title:"Eat Smart — live better",
      image:Foodimg,
    },
    {
      id:"2",
      title:"Active & Streetwear",
      image:Foodimg,
    },
    {
      id:"3",
      title:"Local Experiences",
      image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    }
  ]

}