import FocuSound from "@/components/features/focusSound"
import FocusTime from "@/components/features/focusTime"
import MainSession from "@/components/features/mainSession"
import PageTitle from "@/components/features/pageTitle"
import Title from "@/components/features/title"
import { Pause, Play, RotateCcw, Voicemail } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import beachSound from "../../assets/sound/beach.wav"
import forestSound from "../../assets/sound/forest.wav"
import morningSound from "../../assets/sound/morning.wav"
import oceanSound from "../../assets/sound/ocean.wav"
import rainSound from "../../assets/sound/rain.wav"
import waterSound from "../../assets/sound/water.wav"

interface Todo {
    id: number,
    text: string,
    completed: boolean,
    userId: string
}

const Focus = () => {
    const [todayCount, setTodayCount] = useState<number>(
        Number(localStorage.getItem("todayCount")) || 0
    )
    const [weekCount, setWeekCount] = useState<number>(
        Number(localStorage.getItem("weekCount")) || 0
    )
    const [todos, setTodos] = useState<Todo[]>([])
    const [input, setInput] = useState<string>("")
    const soundRef = useRef<HTMLAudioElement | null>(null)
    const [activeSound, setActiveSound] = useState<string | null>(null)
    const [timeLeft, setTimeLeft] = useState<number>(25 * 60)
    const [isRunning, setIsRunning] = useState<boolean>(false)
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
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
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60)
        const s = seconds % 60
        return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    }
    useEffect(() => {
        if (isRunning) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current!)
                        setIsRunning(false)
                        setTodayCount(prev => prev + 1)
                        setWeekCount(prev => prev + 1)
                        return 0
                    }
                    return prev - 1
                })
            }, 1000)
        }
        else {
            clearInterval(timerRef.current!)
        }
        return () => clearInterval(timerRef.current!)
    }, [isRunning])
    const toggleTimer = () => {
        setIsRunning(!isRunning)
    }
    const resetTimer = () => {
        setIsRunning(false)
        setTimeLeft(25 * 60)
    }

    const addTodo = () => {
        if (!input.trim()) return
        if (todos.length > 2) return
        else {
            const newTodo: Todo = {
                id: Date.now(),
                text: input,
                completed: false,
                userId: ""
            }
            setTodos([...todos, newTodo])
            setInput("")
        }
    }
    const toggleCompleted = (id: number) => {
        setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    }
    useEffect(() => {
        localStorage.setItem("todayCount", String(todayCount))
        localStorage.setItem("weekCount", String(weekCount))
    }, [todayCount, weekCount])
    return (
        <section className="relative bg-gradient-to-br from-(--blue)/50 via-(--blue-hover)/20 to-[#0F1028] min-h-screen w-full">
            <div className="absolute  top-[20%] left-[10%] w-2 h-2 rounded-full bg-(--white) animate-float"></div>
            <div className="absolute top-[50%] left-[30%] w-2 h-2 rounded-full bg-(--white)/80 animate-float"></div>
            <div className="absolute top-[70%] left-[60%] w-2 h-2 rounded-full bg-(--blue-hover)/50 animate-float"></div>
            <div className="absolute top-[90%] left-[40%] w-2 h-2 rounded-full bg-(--blue-hover)/80 animate-float"></div>
            <div className="absolute top-[10%] left-[90%] w-2 h-2 rounded-full bg-(--blue-hover)/10 animate-float"></div>
            <div className="container flex flex-col items-center ">
                <div className="text-center">
                    <PageTitle title="Focus Mode" subtitle="Deep work session" />
                </div>
                <div className="mt-10 flex gap-[24px]">
                    <div className=" bg-(--blue)/90 border flex flex-col items-center border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[750px] h-[755px] rounded-2xl p-[20px]">
                        <div >
                            <div className="mt-30  flex flex-col gap-3 items-center">
                                <h1 className="text-8xl font-normal text-(--white)">{formatTime(timeLeft)}</h1>
                                <p className="font-medium text-[16px] lowercase text-(--gray)">Minutes Remaining</p>
                            </div>
                        </div>
                        <div className="flex gap-3 mt-10 items-center">
                            <div onClick={toggleTimer} className="w-20 h-20 rounded-full flex items-center justify-center text-(--white) bg-violet-500">{isRunning ? <Pause /> : <Play />}</div>
                            <div onClick={resetTimer} className="text-(--white) w-15 h-15 flex items-center justify-center border border-(--gray) rounded-full"><RotateCcw /></div>
                        </div>
                        <div className="mt-10 flex gap-5">
                            <FocusTime onClick={() => setTimeLeft(15 * 60)} minute="15m" />
                            <FocusTime onClick={() => setTimeLeft(25 * 60)} minute="25m" />
                            <FocusTime onClick={() => setTimeLeft(45 * 60)} minute="45m" />
                            <FocusTime onClick={() => setTimeLeft(60 * 60)} minute="60m" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[370px] h-[340px] rounded-2xl p-[20px]">
                            <div className="flex gap-2 items-center">
                                <span className="text-violet-500"><Voicemail /></span>
                                <h3 className="text-xl font-me text-(--white)">Ambient Sound</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-5">
                                <FocuSound isActive={activeSound === "rain"} onClick={() => handleSound("rain", rainSound)} className="h-20 w-40 border-2 border-(--gray)/20" icon="🌧️" voice="Rain" />
                                <FocuSound isActive={activeSound === "ocean"} onClick={() => handleSound("ocean", oceanSound)} className="h-20 w-40 border-2 border-(--gray)/20" icon="🌊" voice="Ocean waves" />
                                <FocuSound isActive={activeSound === "beach"} onClick={() => handleSound("beach", beachSound)} className="h-20 w-40 border-2 border-(--gray)/20" icon="🏖️" voice="Beach" />
                                <FocuSound isActive={activeSound === "forest"} onClick={() => handleSound("forest", forestSound)} className="h-20 w-40 border-2 border-(--gray)/20" icon="🌲" voice="Forest" />
                                <FocuSound isActive={activeSound === "morning"} onClick={() => handleSound("morning", morningSound)} className="h-20 w-40 border-2 border-(--gray)/20" icon="🌅" voice="Morning" />
                                <FocuSound isActive={activeSound === "water"} onClick={() => handleSound("water", waterSound)} className="h-20 w-40 border-2 border-(--gray)/20" icon="💧" voice="Whater" />
                            </div>
                        </div>
                        <div className="bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[370px] h-[240px] rounded-2xl p-[20px]">
                            <Title title="Current Tasks" />
                            <div className="mt-5 flex flex-col gap-3">
                                <div className="flex gap-2">
                                    <input type="text" value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && addTodo()}
                                        placeholder="add task ..."
                                        className="text-(--white) bg-white/10 px-3 py-1 rounded-xl w-full text-[14px]" />
                                </div>
                                {todos.map(todo => (
                                    <li className={`bg-white/10 px-3 py-1 rounded-xl w-full text-[14px] ${todo.completed ? "line-through text-(--gray)" : "text-(--white)/80"}`} onClick={() => toggleCompleted(todo.id)} key={todo.id}>{todo.text}</li>
                                ))}
                            </div>
                        </div>
                        <div className="bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[370px] h-[150px] rounded-2xl p-[20px]">
                            <Title title="Session Stats" />
                            <div className="flex  gap-2 mt-5">
                                <MainSession text="Today" value={todayCount} />
                                <MainSession text="This week" value={weekCount} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Focus