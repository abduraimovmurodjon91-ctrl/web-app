import { Bot, Cloud, Home, ListTodo, Music, NotepadText, ScanEye, } from "lucide-react"
import { Outlet, NavLink } from "react-router-dom"
import Person from "../assets/img/person.png"

const MainLayout = () => {
    const Link = [
        { id: 1, path: "/dashboard", icon: <Home /> },
        { id: 2, path: "/dashboard/focus", icon: <ScanEye /> },
        { id: 3, path: "/dashboard/ai", icon: <Bot /> },
        { id: 4, path: "/dashboard/todo", icon: <ListTodo /> },
        { id: 5, path: "/dashboard/notes", icon: <NotepadText /> },
        { id: 6, path: "/dashboard/music", icon: <Music /> },
        { id: 7, path: "/dashboard/weather", icon: <Cloud /> }
    ]
    const classLink = ({ isActive }: ({ isActive: boolean })) => {
        return `text-xl  flex items-center justify-center gap-2 font-medium w-12 h-12 shadow-xl  px-1 py-6 rounded-xl duration-300 text-(--gray) hover:text-(--white) ${isActive ? "bg-violet-500 text-(--white)" : ""}`
    }
    return (
        <div className="flex min-h-screen min-w-screen">
            <aside className="fixed top-0  flex flex-col gap-5 items-center min-h-screen w-[75px] bg-(--blue-hover)/20 backdrop:blur-xl  p-[20px]">
                <h1 className="text-xl bg-(--blue-hover) w-12 h-12 flex items-center justify-center rounded-2xl text-(--white) font-semibold">FF</h1>
                <ul className="flex flex-col gap-[32px] mt-[32px]">
                    {Link.map((link) => (
                        <NavLink className={classLink} to={link.path} key={link.id}>{link.icon}</NavLink>
                    ))}
                </ul>
                <div className="mt-[80px]">
                    <div className="flex gap-3 bg-[#282a69] p-[8px_12px] rounded-2xl items-center shadow-xl">
                        <div className="w-8 h-8 rounded-full">
                            <img className="w-full shrink-0 h-full" src={Person} alt="" />
                        </div>
                    </div>
                </div>
            </aside>
            <main className="flex-1 ml-[75px] overflow-y-auto "><Outlet /></main>
            <footer></footer>
        </div>
    )
}

export default MainLayout