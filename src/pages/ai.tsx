import AiCard from "@/components/features/aiCard";
import Ansver from "@/components/features/ansver";
import Asistant from "@/components/features/asisitant";
import PageTitle from "@/components/features/pageTitle";
import { useMutation } from "@tanstack/react-query";
import { Astroid, Music, Newspaper, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
type Message = {
  role: "user" | "asistant",
  text: string,
  date: string
}
const Ai = () => {
  const [message, setMessage] = useState<string>("")
  const [messages, setMesages] = useState<Message[]>([])
  const fetchData = async (message: string) => {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: message }] }]
      })

    })
    const data = res.json()
    return data
  }
  const { mutate, isPending } = useMutation({
    mutationFn: fetchData,
    onSuccess: (data, variables) => {
      const aiText = data.candidates[0].content.parts[0].text

      setMesages(prev => [
        ...prev,
        { role: "user", text: variables, date: new Date().toLocaleTimeString() },
        { role: "asistant", text: aiText, date: new Date().toLocaleDateString() },
      ])
      setMessage("")
    }
  })
  const { state } = useLocation()
  const content = state?.content

  useEffect(() => {
    if (content) {
      mutate(`Summarize this note and give key points:\n\n${content}`)
    }
  }, [content])
  return (
    <section className="relative bg-gradient-to-b from-[#0F1028] via-[#1a0f3d] to-[#0F1028] w-full min-h-screen">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 80 }).map((_, i) => (
          <div className="absolute pulse-star rounded-full bg-(--white)" key={i}
            style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: `${Math.random() * 0.7 + 0.1}`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}>

          </div>
        ))}
      </div>
      <div className="container flex flex-col items-start">
        <PageTitle
          title="Ai asistant"
          subtitle="Your Inteligent Productivy companion"
        />
        <div className="mt-10 bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[1200px] h-[700px] rounded-2xl p-[20px]">
          <div className="flex gap-2">
            <span className="text-violet-500">
              <Astroid />
            </span>
            <p className="text-(--white) font-medium text-[16px]">
              Quick Options
            </p>
          </div>
          <div className="flex gap-3 mt-5">
            <AiCard onClick={() => mutate("What is React")} icon={<Newspaper size={15} />} text="What is React" />
            <AiCard onClick={() => mutate("Suggest playlist")} icon={<Music size={15} />} text="Suggest playlist" />
            <AiCard onClick={() => mutate("Productivy tips")} icon={<Newspaper size={15} />} text="Productivy tips" />
            <AiCard onClick={() => mutate("organize tips")} icon={<Newspaper size={15} />} text="organize tips" />
            <AiCard onClick={() => mutate("summarize notes")} icon={<Newspaper size={15} />} text="summarize notes" />
          </div>
          <span className="border-b-2 mt-5 border-(--gray) h-10 w-full"></span>
          <div className="flex flex-col items-center gap-5">
            <div className="overflow-y-auto h-96 px-5 mt-25 scrollbar-hide flex flex-col gap-10">
              {messages.map((msg, index) => (
                msg.role === "user"
                  ? <Ansver key={index} text={msg.text} date={msg.date} />
                  : <Asistant key={index} text={msg.text} date={msg.date} />
              ))}
            </div>
            <form className="flex items-center gap-4 ">
              <input value={message} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMessage(e.target.value)} className="w-[1050px] h-15 rounded-2xl focus:border-(--blue-hover)/40 border-2 border-(--gray)/30 text-(--white) px-3 capitalize" type="search" placeholder="ask me anything" />
              <button type="button" disabled={isPending} onClick={() => mutate(message)} className="text-(--white) bg-(--blue-hover)/80 w-12 h-12  rounded-2xl flex items-center justify-center">{isPending ? "..." : <Send />}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ai;
