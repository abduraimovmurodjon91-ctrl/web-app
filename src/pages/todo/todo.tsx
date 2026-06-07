import Icon from "@/components/features/icon"
import Title from "@/components/features/title"
import { ListTodo, ChevronRight } from "lucide-react"
import { useState } from "react";
import { useNavigate } from "react-router-dom";




const initialTasks = [
    { id: 1, label: "Complete project proposal", done: false },
    { id: 2, label: "Review pull requests", done: false },
    { id: 3, label: "Team meeting at 3 PM", done: false },
];
const Todo = () => {
    const [tasks, setTasks] = useState(initialTasks)

    const toggle = (id:number) => {
        setTasks(tasks.map((t) => (t.id !== id ? { ...t, done: !t.done } : t)))

    }
    const doneCount = tasks.filter((t) => t.done).length
    const navigate = useNavigate()

    return (
        <div onClick={() => navigate("/dashboard/todo")} className="w-[440px] relative h-[250px] relative bg-(--blue)/90 p-[20px] border-(--gray)/10 border-2 group duration-300 hover:border-(--gray)/30 rounded-2xl">
            <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                    <Icon icon={<ListTodo />} className="bg-violet-900 text-violet-200" />
                    <Title title="Tasks" />
                </div>
                <span className="text-(--white)"><ChevronRight /></span>
            </div>
            <div className="mt-5 flex  flex-col gap-3">
                {tasks.map((task) => (
                    <div className="text-blue-100" key={task.id} onClick={() => toggle(task.id)}>
                        <div className={`checkbox ${task.done ? "checked" : ""} `}>
                            {task.done && <span></span>}
                        </div>
                        <span className={`${task.done ? "done" : ""}`}>{task.label}</span>
                    </div>
                ))}
                <p className="text-(--white)">{doneCount} of {tasks.length} task Complete</p>
            </div>
        </div>
    )
}

export default Todo