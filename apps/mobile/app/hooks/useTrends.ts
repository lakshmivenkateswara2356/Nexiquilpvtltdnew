import { useEffect, useState } from "react"
import { getTrends } from "../app/services/trendService";

export const useTrends = () => {

  const [trends,setTrends] = useState<any[]>([])
  const [loading,setLoading] = useState(true)

  useEffect(()=>{

    const load = async ()=>{

      const data = await getTrends()
      setTrends(data)
      setLoading(false)

    }

    load()

  },[])

  return {trends,loading}

}