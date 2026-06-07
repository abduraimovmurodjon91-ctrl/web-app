import { Calendar, Flag, Trash } from "lucide-react"
import { CheckCheck } from "lucide-react"
interface Props {
    task: string,
    level: string,
    when: string,
    category: string
    completed: boolean
    toggleTodo: () => void
    deleteTodo: () => void

}
const levelStyle = {
    high: "border-red-800 text-red-500",
    medium: "border-violet-800 text-violet-500",
    low: "border-blue-800 text-blue-500"
}
const Task = ({ task, level, when, category, completed, toggleTodo, deleteTodo }: Props) => {
    return (
        <div className={`w-[800px] ${completed ? "border-gray-500" : "border-gray-200"}  rounded-xl  h-[90px] border-2  duration-300 px-5 py-3`}>
            <div className="flex justify-between items-center">
                <div className="flex gap-5 items-center">
                    <span onClick={toggleTodo} className="text-(--white)">{completed ? (<CheckCheck />) : (
                        <div className="w-5 h-5 border rounded"></div>
                    )}</span>
                    <div className="flex flex-col gap-3">
                        <h3 className={` ${completed ? "line-through text-(--gray)" : "text-(--white)"} capitalize font-medium text-[15px]`}>{task}</h3>
                        <div className="flex gap-4 items-center">
                            <span className={`${levelStyle[level as keyof typeof levelStyle]} border-2 flex gap-1 rounded-2xl items-center px-3 py-1 text-xs`}><Flag size={16} />{level}</span>
                            <p className="text-(--white) font-medium text-xs flex gap-1 items-center"><Calendar size={16} />{when}</p>
                            <span className="text-(--white) font-medium text-xs">{category}</span>
                        </div>
                    </div>
                </div>
                <span onClick={deleteTodo} className="text-red-400"><Trash size={20} /></span>
            </div>
        </div>
    )
}

export default Task