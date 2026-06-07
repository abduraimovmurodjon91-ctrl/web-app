import Title from "@/components/features/title"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import Icon from "@/components/features/icon"
import { ChevronRight, Cloud } from "lucide-react"
import { useNavigate } from "react-router-dom"


const API_KEY = import.meta.env.VITE_API_KEY

interface Weather {
  main: {
    temp: number,
    humidity: number
    feels_like: number
    temp_max: number
    temp_min: number
  }
  weather: {
    description: string
    icon: string
  }[]
  wind: {
    speed: number
  }
  name: string
}



const Weather = () => {
  const navigate = useNavigate()

  const [city, setCity] = useState<string>("Jizzakh")


  const fetchFunc = async (city: string) => {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,)
    const data = await res.json()
    console.log(data)
    return data
  }
  const { data, isLoading, error } = useQuery<Weather>({
    queryKey: ["city", "tashkent"],
    queryFn: () => fetchFunc(city),
    staleTime: 1000 * 60 * 5,
    retry: 2,
    refetchOnWindowFocus: false,
    enabled: !!city
  })

  if (isLoading) return <h1>loading...</h1>
  
  if (error) return <h1 className="text-red-500 font-medium text-lg">error</h1>


  return (
    <div onClick={() => navigate("/dashboard/weather")} className="w-[440px] border border-(--gray)/10 relative h-[250px] relative bg-(--blue)/90   p-[20px] border-2 border-(--gray)/10 hover:border-(--gray)/30 duration-300   rounded-2xl">
      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <Icon icon={<Cloud />} className="bg-blue-800/20 text-blue-400" />
          <Title title="Weather" />
        </div>
        <span className="text-(--white) group-hover:text-(--blue):"><ChevronRight /></span>
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <h3 className="text-(--white) font-medium text-4xl">{Math.round(data?.main.temp)} ° <span className="text-(--gray) font-medium text-[24px]">C</span></h3>
        <p className="text-(--gray) font-medium text-xl mt-3 capitalize">{data?.weather[0].description}</p>
        <div className="flex items-center gap-3 mt-2">
          <p className="text-[14px]  font-medium text-(--gray)">H:  {Math.round(data?.main.temp_max)} °</p>
          <p className="text-[14px] font-medium text-(--gray)">L:  {Math.round(data?.main.temp_min)} °</p>
        </div>
      </div>
    </div>
  )
}

export default Weather