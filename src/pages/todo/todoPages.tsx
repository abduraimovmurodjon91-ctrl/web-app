import AppButton from "@/components/features/button"
import PageTitle from "@/components/features/pageTitle"
import Statistics from "@/components/features/statistcs"
import Task from "@/components/features/task"
import Title from "@/components/features/title"
import { Plus, Square } from "lucide-react"
import { useState } from "react"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from "@/components/ui/field"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"


interface Todo {
    text: string,
    id: number,
    completed: boolean,
    level: string
    category: string,
    when: string
    createAt: Date
}
const TodoPages = () => {
    const [input, setInput] = useState<string>("")
    const [open, setOpen] = useState<boolean>(false)
    const [category, setCategory] = useState<string>("")
    const [level, setLevel] = useState<string>("")
    const [todo, setTodo] = useState<Todo[]>([])
    const [filter, setFilter] = useState<string>("all")

    const addTodo = () => {
        if (!input.trim()) return
        else {
            const newTodo: Todo = {
                text: input,
                id: Date.now(),
                completed: false,
                category: category,
                level: level,
                createAt: new Date,
                when: new Date().toLocaleDateString()
            }
            setTodo([...todo, newTodo])
            setInput("")
            setLevel("high")
            setCategory("work")
            setOpen(false)
        }
    }
    const toggleTodo = (id: number) => {
        setTodo(todo.map((todos) =>
            todos.id === id
                ? { ...todos, completed: !todos.completed }
                : todos
        ))
    }
    const deleteTodo = (id: number) => {
        setTodo(todo.filter((todos) => todos.id !== id))
    }
    const stats = {
        total: todo.length,
        completed: todo.filter((t) => t.completed).length,
        active: todo.filter((t) => !t.completed).length
    }

    const completed = todo.filter(t => t.completed).length
    const pending = todo.filter(t => !t.completed).length
    const total = todo.length
    const rate = total ? Math.round((completed / total) * 100) : 0

    const getMonday = () => {
        const today = new Date()
        const day = today.getDay()
        const diff = day === 0 ? -6 : 1 - day
        const monday = new Date(today)
        monday.setDate(today.getDate() + diff)
        monday.setHours(0, 0, 0, 0)
        return monday
    }
    const monday = getMonday()
    const thisWeekTodos = todo.filter(t => new Date(t.createAt) >= monday)
    const thisWeekendCompleted = thisWeekTodos.filter(t => t.completed).length

    const filterTodos = todo.filter(t => {
        if (filter === "all") return true
        if (filter === "completed") return t.completed
        if (filter === "pending") return !t.completed
    })

    return (
        <section className="bg-gradient-to-b from-[#0F1028] via-[#2d1b69]/40 to-(--gray)/10  relative min-h-screen w-full">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] right-[50%] w-64 h-64 rounded-full bg-indigo-500/5 animate-float"></div>
                <div className="absolute top-[20%] right-[60%] w-96 h-96 rounded-full bg-indigo-500/5 animate-float" style={{ animationDelay: "2s" }}></div>
                <div className="absolute top-[50%] right-[70%] w-48 h-48 rounded-full bg-indigo-500/5 animate-float" style={{ animationDelay: "1s" }}></div>
            </div>
            <div className="container">
                <PageTitle title="Tasks" subtitle="Manage your daily activities" />
                <div className="flex gap-[24px]">
                    <div>
                        <div>
                            <form className="w-[800px] flex gap-3 px-3 items-center justify-center mt-5 h-[80px] rounded-xl border-2 border-(--blue-hover)/50">
                                <input className="w-[680px] text-(--white) font-medium text-[16px] px-3 h-[50px] rounded-xl border-2 border-(--gray)/30" placeholder="Add a new task" type="search" />
                                <button type="button" onClick={() => setOpen(true)} className="w-28 h-[50px] rounded-2xl flex items-center justify-center gap-2"><Plus />Add</button>
                            </form>
                            <Dialog open={open} onOpenChange={setOpen}>
                                <DialogContent>
                                    <FieldSet className="w-full max-w-sm">
                                        <FieldLegend>Create New Note</FieldLegend>
                                        <FieldDescription>
                                            Organize your tasks and keep track of your priorities.
                                        </FieldDescription>
                                        <FieldGroup>
                                            <Field>
                                                <FieldLabel htmlFor="note">Note Title</FieldLabel>
                                                <Input value={input} onChange={(e) => setInput(e.target.value)} id="note" type="text" placeholder="Enter your note title..." />
                                            </Field>
                                            <div className="grid grid-cols-2 gap-4">
                                                <Field>
                                                    <FieldLabel htmlFor="category">Category</FieldLabel>
                                                    <select className="w-full border border-(--gray) bg-transparent px-3 py-2 text-(--white)" value={category} onChange={(e) => setCategory(e.target.value)}>
                                                        <option value="work">💼 Work</option>
                                                        <option value="personal">👤 Personal</option>
                                                        <option value="ideas">💡 Ideas</option>
                                                        <option value="other">📌 Other</option>
                                                    </select>
                                                </Field>
                                                <Field>
                                                    <FieldLabel htmlFor="priority">Priority Level</FieldLabel>
                                                    <select className="w-full rounded-lg border border-(--gray)/30 bg-transparent px-3 py-2 text-(--white)" value={level} onChange={(e) => setLevel(e.target.value)}>
                                                        <option value="high">🔴 High</option>
                                                        <option value="medium">🟡 Medium</option>
                                                        <option value="low">🟢 Low</option>
                                                    </select>
                                                </Field>
                                                <Button onClick={addTodo}>save</Button>
                                            </div>
                                        </FieldGroup>
                                    </FieldSet>
                                </DialogContent>
                            </Dialog>
                            <div className="mt-8">
                                <div className="flex gap-3">
                                    <AppButton onClick={() => setFilter("all")} btnText="All tasks" className="bg-(--gray)/40 px-4 py-2 rounded-xl text-(--white) text-[14px] font-medium" />
                                    <AppButton onClick={() => setFilter("pending")} btnText="Pending " className="bg-(--gray)/40 focus-bg-(--blue)/50 px-4 py-2 rounded-xl text-[14px] text-(--white) font-medium" />
                                    <AppButton onClick={() => setFilter("completed")} btnText="Completed" className="bg-(--gray)/40 px-4 py-2 rounded-xl text-(--white) text-[14px] font-medium" />
                                </div>
                                <div className="mt-10 flex flex-col gap-5">
                                    {filterTodos.map((todos) => (
                                        <Task task={todos.text} deleteTodo={() => deleteTodo(todos.id)} toggleTodo={() => toggleTodo(todos.id)} when={todos.when} category={todos.category} level={todos.level} completed={todos.completed} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-8">
                        <div className="bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[450px] h-[520px] rounded-2xl p-[20px]">
                            <Title title="Stastics" />
                            <div className="mt-5 flex flex-col gap-5">
                                <Statistics classText="text-(--white)" value={stats.total} text="total tasks" className="bg-(--blue)/50" />
                                <Statistics classText="text-(--blue-hover)" value={stats.completed} text="completed" className="bg-(--blue-hover)/10" />
                                <Statistics classText="text-blue-800/60" value={stats.active} text="pending" className="bg-blue-800/10" />
                                <Statistics classText="text-red-800" value={2} text="high priority" className="bg-red-500/10" />
                            </div>
                        </div>
                        <div className="bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[450px] h-[450px] rounded-2xl p-[20px]">
                            <Title title="Progress Overview" />
                            <div className="flex flex-col gap-3 justify-center items-center mt-10">
                                <div style={{ background: `conic-gradient(#6366f1 ${rate}%, #3b82f6 ${rate}%)` }} className="w-[150px] h-[150px] rounded-full flex items-center justify-center">
                                    <div className="w-[100px] h-[100px]  bg-[#1a1a2e] rounded-full flex items-center justify-center">
                                        <span className="text-(--white) font-medium textxl">{rate}%</span>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <span className="text-violet-500 flex items-center gap-1 text-[14px] font-medium "><Square />pending {pending}</span>
                                    <span className="text-blue-500 flex items-center gap-1 font-medium text-[14px]"><Square />completed {completed}</span>
                                </div>
                                <div className="mt-10 text-center">
                                    <h3 className="text-3xl font-medium text-(--white)">{total}</h3>
                                    <p className="text-(--gray) font-medium text-lg">Completion Rate</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-(--blue)/90 border border-(--gray)/10 border border-(--gray)/10 hover:border-(--gray)/20 duration-300   w-[450px] h-[200px] rounded-2xl p-[20px]">
                            <Title title="This Week" />
                            <div className="flex flex-col gap-4 mt-3">
                                <div className="flex justify-between">
                                    <h3 className="font-medium text-(--gray) text-[14px]">Tasks completed</h3>
                                    <p className="text-violet-500 text-[14px] font-medium">{thisWeekendCompleted}</p>
                                </div>
                                <div className="flex justify-between">
                                    <h3 className="font-medium text-(--gray) text-[14px]">Productivity Score</h3>
                                    <p className="text-blue-500 text-[14px] font-medium">{rate}%</p>
                                </div>
                                <div className="flex justify-between">
                                    <h3 className="font-medium text-(--gray) text-[14px]">Streak</h3>
                                    <p className="text-red-400 text-[14px] font-medium">7 days</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TodoPages