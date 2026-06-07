import Title from "@/components/features/title"
import { CloudRain, Droplets, Eye, Search, Wind } from "lucide-react"
import WeatherMainCard from "@/components/features/weatherMainCard"
import WeathrIcon from "@/components/features/weatherIcon"
import DailyWeather from "@/components/features/dailyWeather"
import { useState, type FormEvent } from "react"
import { useQuery } from "@tanstack/react-query"
import PageTitle from "@/components/features/pageTitle"

const API_KEY = import.meta.env.VITE_API_KEY


interface Weather {
    main: {
        temp: number,
        humidity: number
        feels_like: number,
        temp_min: number
        temp_max: number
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
const WeatherPages = () => {
    const [city, setCity] = useState<string>("tashkent")
    const [input, setInput] = useState<string>("")

    const fetchData = async (city: string) => {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        const data = await res.json()
        return data
    }

    const { data, isLoading, error } = useQuery<Weather>({
        queryKey: ["city", city],
        queryFn: () => fetchData(city),
        refetchOnWindowFocus: false,
        retry: 2,
        enabled: !!city,
        staleTime: 1000 * 60 * 5
    })

    const foreCastData = async (city: string) => {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`)
        const data = await res.json()
        return data
    }
    const { data: Forecast } = useQuery({
        queryKey: ["forecast", city],
        queryFn: () => foreCastData(city),
        refetchOnWindowFocus: false,
        retry: 2,
        enabled: !!city,
        staleTime: 1000 * 60 * 5

    })

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!input.trim()) return
        setCity(input)
        setInput("")
    }

    const dailyForecast = Forecast?.list.filter(item =>
        item.dt_txt.includes("15:00:00")
    ).slice(0, 7)  // 7 kun


    if (isLoading) return <div className="min-h-screen bg-[#0F1028] flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-white/20 border-t-indigo-500 animate-spin" />
    </div>
    if (error) return <p className="text-red-500 font-medium text-lg">error</p>


    return (
        <section className="min-h-screen w-full relative bg-gradient-to-b from-(--blue) via-[#0f2d4f] to-(--gray)/10">
            <div className="absolute  inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 50 }).map((_, i) => (
                    <div key={i} className="rain absolute w-[2px] h-[15px] bg-blue-300/40" style={{ left: `${Math.random() * 100}%`, animationDuration: `${Math.random() * 1 + 0.5}s`, animationDelay: `${Math.random() * 2}s` }}>
                    </div>
                ))}
            </div>
            <div className="container">
                <div className="flex gap-50 items-center">
                    <div className="px-20">
                        <PageTitle title="Weather" />
                    </div>
                    <form onSubmit={handleSubmit} className="w-[400px] flex gap-2 h-12 flex items-center rounded-lg bg-(--blue)/90 border border-(--gray)/10 hover:border-(--gray)/20 duration-300  text-(--white) p-[8px_12px]">
                        <span><Search className="" /></span>
                        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="search city" className="text-[16px] font-medium" type="text" />
                    </form>
                </div>
                <div className="flex justify-center mt-5 items-center">
                    <div className="bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[1200px] h-[350px] rounded-2xl p-[20px]" >
                        <div className="flex justify-between items-center">
                            <div className="flex flex-col gap-2 items-center">
                                <div className="w-[150px] h-[150px]">
                                    <img className="w-full h-full" src={`https://openweathermap.org/img/wn/${data?.weather[0].icon}@2x.png`} alt="" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h1 className="text-(--white) font-semibold text-6xl">{Math.round(data?.main?.temp)}°</h1>
                                    <span className="text-(--gray) capitalize font-medium text-lg">{data?.weather[0].description}</span>
                                    <div className="flex gap-2 items-center">
                                        <span className="text-[14px] text-(--gray) font-medium">H: {Math.round(data?.main.temp_max)}°</span>
                                        <span className="text-[14px] text-(--gray) font-medium">L: {Math.round(data?.main.temp_min)}°</span>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <WeatherMainCard className="text-violet-400" icon={<Wind />} weather="wind" value={data?.wind.speed} sels="km/h" />
                                <WeatherMainCard className="text-blue-500" icon={<Droplets />} weather="humididty" value={data.main?.humidity} sels="%" />
                                <WeatherMainCard className="text-violet-400" icon={<Eye />} weather="feels like" value={Math.round(data?.main?.feels_like)} sels="°C" />
                                <WeatherMainCard className="text-red-400" icon={<CloudRain />} weather="feels like" value={Math.round(data?.main?.feels_like)} sels="°C" />
                            </div>

                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center mt-12 ">
                    <div className="bg-(--blue)/90 border border-(--gray)/10  w-[1200px] h-[200px] rounded-2xl p-[20px]">
                        <div className="flex gap-[32px] items-center">
                            {Forecast?.list.slice(0, 8).map((item, i) => (
                                <WeathrIcon key={i} img={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                                    when={item.dt_txt.slice(11, 16)}
                                    temperature={`${Math.round(item.main.temp)}°`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="mt-[50px] flex items-center justify-center">
                    <div className="bg-(--blue)/90 border border-(--gray)/10  w-[1200px] h-[620px] rounded-2xl p-[20px]">
                        <Title title="5-day forecast" />
                        <div className="mt-5 flex flex-col gap-4">
                            {dailyForecast?.map((item, i) => (
                                <DailyWeather
                                    key={i}
                                    img={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                                    when={item.dt_txt.slice(0, 10)}
                                    description={item.weather[0].description}
                                    max_temp={`${Math.round(item.main.temp_max)}°C`}
                                    min_temp={`${Math.round(item.main.temp_min)}°C`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WeatherPages