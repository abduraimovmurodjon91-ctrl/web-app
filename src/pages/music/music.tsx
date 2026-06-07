import PageTitle from "@/components/features/pageTitle"
import MusicImg from "../../assets/img/QWZPl0.png"
import {
    Shuffle,
    SkipBack,
    Play,
    Pause,
    SkipForward,
    Repeat,
    Heart,
    Volume2,
    Search,
} from "lucide-react"
import Title from "@/components/features/title"
import Playlist from "@/components/features/playlist"
import FocuSound from "@/components/features/focusSound"
import Library from "@/components/features/library"
import { useEffect, useRef, useState, } from "react"
import { useQuery } from "@tanstack/react-query"
import Loading from "@/components/features/loading"

import beachSound from "../../assets/sound/beach.wav"
import forestSound from "../../assets/sound/forest.wav"
import morningSound from "../../assets/sound/morning.wav"
import oceanSound from "../../assets/sound/ocean.wav"
import rainSound from "../../assets/sound/rain.wav"
import waterSound from "../../assets/sound/water.wav"


interface Track {
    id: string | number
    name: string
    artist_name: string
    album_name: string
    image: string
    audio: string
    duration: number
}

const CLIENT_ID = import.meta.env.VITE_JAMENDO_CLIENT_ID

const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
    const s = Math.floor(secs % 60)
    return `${m}:${s.toString().padStart(2, "0")}`
}

const Music = () => {
    const [music, setMusic] = useState<string>("")
    const [activeSound, setActiveSound] = useState<string | null>(null)
    const [input, setInput] = useState<string>("")
    const soundRef = useRef<HTMLAudioElement | null>(null)
    const audioRef = useRef<HTMLAudioElement | null>(null)
    const [isPlaying, setIsPlaying] = useState<boolean | null>(null)
    const [selectedTrack, setSelectedTrack] = useState<Track | null>(null)
    const [currnetTime, setCurrentTime] = useState<number>(0)
    const [duration, setDuration] = useState<number>(0)
    const [volume, setVolume] = useState<number>(0.5)
    const [favourite, setfavourite] = useState<Track[]>(([]))


    const playlist: Track[] = [
        {
            id: "2183023",
            name: "Snowfall",
            artist_name: "Sound Gallery by Dmitry Taras",
            album_name: "Snowfall",
            image: "https://usercontent.jamendo.com?type=album&id=571206&width=300&trackid=2183023",
            audio: "https://prod-1.storage.jamendo.com/?trackid=2183023&format=mp32&from=hL6o6T6YV9IgY6NlD%2BfKPA%3D%3D%7CjJmrNDHWk6kdEKAjHIL0AQ%3D%3D",
            duration: 135
        },
        {
            id: "2133952",
            name: "Snowfall",
            artist_name: "Keyproff",
            album_name: "Snowfall",
            image: "https://usercontent.jamendo.com?type=album&id=571206&width=300&trackid=2183023",
            audio: "https://prod-1.storage.jamendo.com/?trackid=2133952&format=mp32&from=GQ5mb06QU9PN8Hz555dv2g%3D%3D%7ChsvzE3QgMC9IxfWtSidLgg%3D%3D",
            duration: 97
        }, {
            id: "1386908",
            name: "Rain and September",
            artist_name: "Serotonin",
            album_name: "This October",
            image: "https://usercontent.jamendo.com?type=album&id=162675&width=300&trackid=1386908",
            audio: "https://prod-1.storage.jamendo.com/?trackid=1386908&format=mp32&from=KN8aZ6ULuqgj%2FemPBJqOXA%3D%3D%7CnhqVlTDdr5h38v5TzqdvGQ%3D%3D",
            duration: 212
        }, {
            id: "1304772",
            name: "Hometown (rain sound)",
            artist_name: "Sound Gallery by Dmitry Taras",
            album_name: "Hometown (rain sound)",
            image: "https://usercontent.jamendo.com?type=album&id=305246&width=300&trackid=1304772",
            audio: "https://prod-1.storage.jamendo.com/?trackid=1304772&format=mp32&from=QfDs4WKH3Yj%2BvQRb53%2BkEA%3D%3D%7CgN089m89H9iKLyBLszWkiA%3D%3D",
            duration: 258
        },

    ]

    const musicFn = async (music: string) => {
        const res = await fetch(`https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&limit=10&include=musicinfo&imagesize=300&audioformat=mp32&search=${music}`)
        const data = await res.json()
        console.log(data)
        return data
    }
    const { data, isLoading, error } = useQuery<Track>({
        queryKey: ["music", music],
        queryFn: () => musicFn(music),
        retry: 2,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
        enabled: !!music
    })
    const handleSubmit = () => {
        setMusic(input)
        setInput("")
    }
    const handleTrackSelect = (track: Track) => {
        setSelectedTrack(track)
        setMusic("")
        if (audioRef.current) {
            audioRef.current.pause()
        }
        audioRef.current = new Audio(track.audio)
        audioRef.current.play()
        setIsPlaying(true)
    }

    const togglePlay = () => {
        if (!audioRef.current) return

        if (isPlaying) {
            audioRef.current.pause()
        }
        else {
            audioRef.current.play()
        }
        setIsPlaying(!isPlaying)
    }

    const handleSound = (soundName: string, soundFile: string) => {
        if (activeSound === soundName) {
            soundRef.current?.pause()
            setActiveSound(null)
            return
        }
        else {
            soundRef.current?.pause()
            soundRef.current = new Audio(soundFile)
            soundRef.current.loop = true
            soundRef.current.volume = 0.5
            soundRef.current.play()
            setActiveSound(soundName)
        }
    }

    useEffect(() => {
        const audio = audioRef.current
        if (!audio) return
        const ontimeUpdate = () => setCurrentTime(audio.currentTime)
        const onLoaded = () => setDuration(audio.duration)

        audio.addEventListener("timeupdate", ontimeUpdate),
            audio.addEventListener("loadedmetadata", onLoaded)

        return () => {
            audio.removeEventListener("timeupdate", ontimeUpdate)
            audio.removeEventListener("loadedmetadata", onLoaded)
        }
    }, [selectedTrack])

    const playTrack = (track: Track) => {
        if (audioRef.current) {
            audioRef.current.pause()
        }
        audioRef.current = new Audio(track.audio)
        audioRef.current.volume = volume
        audioRef.current?.play()
        setSelectedTrack(track)
        setIsPlaying(true)
        setCurrentTime(0)
        setDuration(0)
    }

    const toggleAudio = () => {
        if (!audioRef.current) return
        if (isPlaying) {
            audioRef.current.pause()
        }
        else {
            audioRef.current.play()
        }
        setIsPlaying(!isPlaying)
    }
    const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = (Number(e.target.value))
        setVolume(value)
        if (audioRef.current) {
            audioRef.current.volume = value
        }
    }
    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = (Number(e.target.value))
        if (audioRef.current) {
            audioRef.current.currentTime
            rentTime = value
        }
        setCurrentTime(value)
    }
    const handleSkip = (direction: "next" | "prev") => {
        const currentIndex = playlist.findIndex((t) => t.id === selectedTrack?.id)
        if (direction === "next") {
            const nextIndex = (currentIndex + 1) % playlist.length
            playTrack(playlist[nextIndex])
        }
        else {
            const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length
            playTrack(playlist[prevIndex])
        }
    }
    const trackFavourite = (track: Track) => {
        if (favourite.some((t) => t.id === track.id)) {
            setfavourite(favourite.filter((t) => t.id !== track.id))
        } else {
            setfavourite([...favourite, track])
        }
    }
    if (error) return <h1 className="text-red-500">error</h1>
    if (isLoading) return <Loading />
    return (
        <section className="relative bg-gradient-to-b from-[#0F1028] via-[#3d0f2f] to-[#0F1028] min-h-screen w-full">
            <div className="absolute  top-[20%] left-[10%] w-2 h-2 rounded-full bg-(--white) animate-float"></div>
            <div className="absolute top-[50%] left-[30%] w-2 h-2 rounded-full bg-(--white)/80 animate-float"></div>
            <div className="absolute top-[70%] left-[60%] w-2 h-2 rounded-full bg-(--blue-hover)/50 animate-float"></div>
            <div className="absolute top-[90%] left-[40%] w-2 h-2 rounded-full bg-(--blue-hover)/80 animate-float"></div>
            <div className="absolute top-[10%] left-[90%] w-2 h-2 rounded-full bg-(--blue-hover)/10 animate-float"></div>
            <div className="container">
                <div className="flex gap-10 relative">
                    <PageTitle title="Music Player" subtitle="your personal soundtrack" />
                    <div className="">
                        <form className="w-[600px] flex items-center gap-3 px-2 py-2 h-12 rounded-2xl border-2 border-(--gray)">
                            <span className="text-(--white)" onClick={handleSubmit}><Search /></span>
                            <input onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault()
                                    handleSubmit()
                                }
                            }} value={input} onChange={(e) => setInput(e.target.value)} type="text" className="text-(--white) font-medium text-[16px]" placeholder="music search or invite link" />
                        </form>
                        {music && data?.results && data?.results.length > 0 && (
                            <div onClick={() => { setMusic("") }} className="max-h-[300px] mt-5 absolute top-full w-150 bg-(--blue-hover)/20 rounded-xl scrollbar-hide overflow-y-auto flex flex-col gap-5">
                                {data?.results.map((track) => (
                                    <div className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-white/10 transition-all" key={track.id} onClick={() => handleTrackSelect(track)}>
                                        <img className="w-12 rounded-lg h-12" src={track.image} alt={track.name} />
                                        <div className="flex flex-col gap-1">
                                            <p className="text-(--white) font-medium">{track.name}</p>
                                            <p className="text-(--gray) font-normal">{track.artist_name}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="flex gap-[24px] mt-5">
                    <div className="bg-(--blue)/90 border flex flex-col items-center border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[900px] h-[755px] rounded-2xl p-[20px]">
                        <div className="mt-3 flex flex-col gap-3 justify-center items-center">
                            <img className="w-60 h-60 rounded-xl" src={selectedTrack ? selectedTrack.image : MusicImg} alt="" />
                            <h3 className="text-(--white) font-medium text-3xl capitalize">
                                {selectedTrack ? selectedTrack.name : "midnight city"}
                            </h3>
                            <span className="text-(--gray) font-medium text-[16px] capitalize">
                                {selectedTrack ? selectedTrack.artist_name : "lufi dreams"}
                            </span>
                            <span className="text-(--gray) font-medium text-[14px] capitalize">
                                {selectedTrack ? selectedTrack.album_name : "Ursan nights"}
                            </span>
                            <div className="w-full px-6 mt-4">
                                <div className="relative w-full h-1.5 bg-white/10 rounded-full">
                                    <div style={{ width: `${currnetTime / duration * 100}%` }} className="absolute top-0 left-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                                        <input type="range" min={0} max={duration} value={currnetTime} onChange={handleSeek} className="absolute inset-0 w-full opacity-0 cursor-pointer h-full" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-5 mt-4 items-center">
                                <span className="text-(--gray) font-medium text-[14px]">{formatTime(currnetTime)}</span>
                                <span className="text-(--white)"><Shuffle /></span>
                                <span onClick={() => handleSkip("next")} className="text-(--white)"><SkipBack /></span>
                                <span onClick={togglePlay} className="text-(--white) bg-(--blue-hover)/80 h-20 w-20 rounded-full flex items-center justify-center">{isPlaying ? <Pause /> : <Play />}</span>
                                <span onClick={() => handleSkip("prev")} className="text-(--white)"><SkipForward /></span>
                                <span className="text-(--white)"><Repeat /></span>
                                <span className="text-(--gray) font-medium text-[14px]">{formatTime(duration)}</span>
                            </div>
                            <div className="flex gap-3 items-center mt-5 justify-start text-(--white)"><Heart onClick={() => trackFavourite(selectedTrack)} className={favourite.some((t) => t.id === selectedTrack?.id) ? "text-red-500" : "text-(--white)"} /><Volume2 />
                                <input type="range" min={0} max={1} step={0.01} value={volume} onChange={handleVolume} className="w-50 accent-purple-500 cursor-pointer" />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-6">
                        <div className="bg-(--blue)/90 border  border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[450px] h-[400px] rounded-2xl p-[20px]">
                            <Title title="playlist" />
                            <div className="mt-5 flex flex-col gap-9">
                                {playlist.map((track, index) => (
                                    <Playlist onClick={() => playTrack(track)} key={index} image={track.image} author={track.artist_name} music={formatTime(track.duration)} />
                                ))}
                            </div>
                        </div>
                        <div className="bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[450px] h-[330px] rounded-2xl p-[20px]">
                            <Title title="Ambient Max" />
                            <div className="grid grid-cols-3 gap-6 mt-5">
                                <FocuSound isActive={activeSound === "rain"} onClick={() => handleSound("rain", rainSound)} className="h-25 w-30  duration-300 hover:bg-(--gray)/20" icon="🌧️" voice="Rain" />
                                <FocuSound isActive={activeSound === "ocean"} onClick={() => handleSound("ocean", oceanSound)} className="h-25 w-30 duration-300 hover:bg-(--gray)/20" icon="🌊" voice="Ocean waves" />
                                <FocuSound isActive={activeSound === "beach"} onClick={() => handleSound("beach", beachSound)} className="h-25 w-30 duration-300 hover:bg-(--gray)/20" icon="🏖️" voice="beach" />
                                <FocuSound isActive={activeSound === "forest"} onClick={() => handleSound("forest", forestSound)} className="h-25 w-30 duration-300 hover:bg-(--gray)/20" icon="🌲" voice="Forest" />
                                <FocuSound isActive={activeSound === "morning"} onClick={() => handleSound("morning", morningSound)} className="h-25 w-30 duration-300 hover:bg-(--gray)/20" icon="🌅" voice="morning" />
                                <FocuSound isActive={activeSound === "water"} onClick={() => handleSound("water", waterSound)} className="h-25 w-30 duration-300 hover:bg-(--gray)/20" icon="💧" voice="Water" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-(--blue)/90 mt-10 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[1360px] h-[585px] rounded-2xl p-[20px]">
                    <Title title="Library" />
                    <div className="mt-5 flex flex-col gap-4">
                        {favourite.map((track) => (
                            <Library onFavourite={() => trackFavourite(track)} key={track.id} image={track.image} number={1} author={track.artist_name} sound={track.name} category={track.album_name} time={formatTime(track.duration)} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Music