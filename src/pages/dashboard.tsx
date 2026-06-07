import Todo from "./todo/todo"
import Notes from "./note/notes"
import Pomidoro from "./focus/pomidoro"
import Weather from "./weather/weather"
import HomeMusic from "./music/homeMusic"
import Progress from "./progress"
import { useEffect, useState } from "react"
import { auth, db } from "@/firebase"
import { doc, getDoc } from "firebase/firestore"
const Dashboard = () => {
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })
  const hours = new Date().getHours()
  const greeting = () => {
    if (hours >= 0 && hours < 6) return "Good night"
    if (hours >= 6 && hours < 12) return "Good morning"
    if (hours >= 12 && hours < 18) return "Good afternoon"
    return "good Evening"
  }
  const [userName, setUserName] = useState<string>("")

  useEffect(() => {
    const getUser = async () => {
      const user = auth.currentUser
      if (!user) return
      const docreF = doc(db, "users", user.uid)
      const docSnap = await getDoc(docreF)
      if (docSnap.exists()) {
        setUserName(docSnap.data().fullName)
      }
    }
    getUser()
  }, [])
  return (
    <section className="container">
      <div className="mt-[100px] flex flex-col gap-1 ">
        <h1 className="text-3xl font-semibold capitalize text-(--white)">{greeting()} {userName}</h1>
        <p className="text-[18px] text-white/40 font-semibold">{date}</p>
      </div>
      <div className=" flex flex-col gap-5 items-center mt-20">
        <div className="flex gap-[32px] ">
          <Weather />
          <Todo />
          <Notes />
        </div>
        <div className="flex gap-[32px] items-center">
          <Pomidoro />
          <HomeMusic />
          <Progress />
        </div>
      </div>
    </section>
  )
}

export default Dashboard