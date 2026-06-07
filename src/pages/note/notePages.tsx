import Key from "@/components/features/key"
import PageTitle from "@/components/features/pageTitle"
import SearchNotes from "@/components/features/searchNotes"
import Title from "@/components/features/title"
import { Astroid, Clock, Plus, Search } from "lucide-react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import DialogMain from "@/components/features/dialog"
import { useNavigate } from "react-router-dom"

interface Note {
    id: number
    text: string
    subtitle: string
    content: string
    category: string
    date: string
}

const NotePages = () => {
    const [note, setNote] = useState<Note[]>([])
    const [input, setInput] = useState<string>("")
    const [category, setCategory] = useState<string>("work")
    const [subtitle, setSubtitle] = useState<string>("")
    const [content, setContent] = useState<string>("")
    const [selectNote, setSelectedNote] = useState<Note | null>(null)
    const [search, setSearch] = useState<string>("")

    const saveNote = () => {
        if (!input.trim()) return

        if (selectNote) {
            setNote(note.map(n =>
                n.id === selectNote.id
                    ? { ...n, text: input, subtitle, category, content }
                    : n
            ))
        } else {
            if (note.length >= 4) return
            const newNote: Note = {
                id: Date.now(),
                text: input,
                subtitle,
                category,
                content,
                date: new Date().toLocaleDateString()
            }
            setNote([...note, newNote])
        }

        setSelectedNote(null)
        setInput("")
        setSubtitle("")
        setCategory("work")
        setContent("")
    }

    const filteredNote = note.filter((n) =>
        n.text.toLowerCase().includes(search.toLowerCase())
    )
    const deleteNote = () => {
        if (!selectNote) return
        setNote(note.filter(n => n.id !== selectNote.id))
        setSelectedNote(null)
        setInput("")
        setSubtitle("")
        setCategory("work")
        setContent("")
    }
    const shareNote = () => {
        if (!selectNote) return

        const text = `${selectNote.text}\n\n${selectNote.subtitle}\n\n${selectNote.content}`
        navigator.clipboard.writeText(text)
    }
    const navigate = useNavigate()
    return (
        <section className="relative bg-gradient-to-b from-[#0F1028] to-(--gray)/10 via-[#3d0f2f]/50 w-full min-h-screen">
            <div className="container">
                <PageTitle title="Notes" subtitle="Capture your thoughts" />

                <div className="flex justify-between mt-10">

                    <div className="bg-(--blue)/90 border border-(--gray)/10 hover:border-(--gray)/20 duration-300 w-[300px] h-[800px] rounded-2xl p-[20px]">
                        <div className="flex gap-2 items-center">
                            <form className="flex items-center gap-2 w-50 border-2 border-(--gray)/30 rounded-xl h-10 px-3">
                                <span className="text-(--gray)"><Search size={20} /></span>
                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="text-(--gray) bg-transparent outline-none"
                                    placeholder="search notes"
                                    type="search"
                                />
                            </form>
                            <button
                                onClick={() => {
                                    setSelectedNote(null)
                                    setInput("")
                                    setSubtitle("")
                                    setCategory("work")
                                    setContent("")
                                }}
                                className="w-10 h-10 rounded-xl flex items-center justify-center"
                            >
                                <Plus />
                            </button>
                        </div>

                        <div className="flex flex-col gap-5 mt-5">
                            {filteredNote.map((notes) => (
                                <SearchNotes
                                    onClick={() => {
                                        setSelectedNote(notes)
                                        setInput(notes.text)
                                        setSubtitle(notes.subtitle)
                                        setCategory(notes.category)
                                        setContent(notes.content)
                                    }}
                                    content={notes.content}
                                    key={notes.id}
                                    text={notes.text}
                                    subtitle={notes.subtitle}
                                    category={notes.category}
                                    date={notes.date}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="bg-(--blue)/90 border border-(--gray)/10 hover:border-(--gray)/20 duration-300 w-[700px] h-[800px] rounded-2xl p-[20px]">
                        <div className="flex justify-between items-center">
                            <Title title="Editor" />
                            <div className="flex gap-3">
                                <button className="px-2 rounded-2xl py-2 w-15 text-xs h-10">Preview</button>
                                <button
                                    onClick={saveNote}
                                    className="px-2 rounded-2xl py-2 w-15 h-10 text-xs"
                                >
                                    Save
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 mt-4">
                            <Input
                                className="text-(--white) font-medium text-[16px]"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Note title..."
                            />
                            <div className="flex gap-3">
                                <Input
                                    value={subtitle}
                                    onChange={(e) => setSubtitle(e.target.value)}
                                    placeholder="Subtitle..."
                                    className="flex-1 text-(--white) font-medium text-[16px]"
                                />
                                <select
                                    className="rounded-lg border border-(--gray)/30 bg-transparent px-3 py-2 text-(--white)"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option value="work">💼 Work</option>
                                    <option value="personal">👤 Personal</option>
                                    <option value="ideas">💡 Ideas</option>
                                    <option value="other">📌 Other</option>
                                </select>
                            </div>
                        </div>

                        <textarea
                            value={content}
                            onChange={(e) => {
                                setContent(e.target.value)
                                if (selectNote) {
                                    setNote(note.map(n =>
                                        n.id === selectNote.id ? { ...n, content: e.target.value } : n
                                    ))
                                }
                            }}
                            className="text-(--white) font-medium text-[16px] outline-none bg-(--blue)/90 border mt-4 border-(--gray)/10 hover:border-(--gray)/20 duration-300 w-full h-[530px] rounded-2xl p-[20px]"
                        />
                        <div className="flex gap-3 items-center mt-3">
                            <div className="flex gap-2 items-center">
                                <span className="text-(--gray)"><Clock size={15} /></span>
                                <p className="text-(--gray) font-medium text-xs">{selectNote
                                    ? new Date(selectNote.date).toLocaleDateString("en-US", {
                                        hour: "2-digit",
                                        minute: "2-digit"
                                    })
                                    : "—"
                                } last edited </p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <span className="text-(--gray) font-normal text-xs">
                                    {content.split(/\s+/).filter(Boolean).length}
                                </span>
                                <p className="text-(--gray) font-medium text-xs">words</p>
                            </div>
                            <div className="flex gap-2 items-center">
                                <span className="text-(--gray) font-medium text-xs">{content.length}</span>
                                <p className="text-(--gray) font-medium text-xs">characters</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-5">
                        <div className="bg-(--blue)/90 border border-(--gray)/10 hover:border-(--gray)/20 duration-300 w-[300px] h-[500px] rounded-2xl p-[20px]">
                            <div className="flex gap-3 items-center">
                                <span className="text-violet-500"><Astroid size={20} /></span>
                                <Title title="Ai summary" />
                            </div>
                            <div className="flex flex-col gap-3 mt-5">
                                <h3 className="text-(--gray)/80 font-medium text-[14px]">Key Points</h3>
                                <Key text="Q2 planning meeting focused on feature roadmap" />
                                <Key text="Q2 planning meeting focused on feature roadmap" />
                                <Key text="Q2 planning meeting focused on feature roadmap" />
                            </div>
                            <h3 className="text-(--gray)/80 mt-5 font-medium text-[14px]">Pages</h3>
                            <div className="grid grid-cols-3 gap-3 mt-3">
                                <DialogMain text={selectNote?.content} />
                                <DialogMain text={selectNote?.content} />
                                <DialogMain text={selectNote?.content} />
                                <DialogMain text={selectNote?.content} />
                            </div>
                            <div>
                                <h3 className="text-(--white)/80 mt-5 font-medium text-[14px]">Productive</h3>
                                <button onClick={() => navigate("/dashboard/ai", { state: { content } })} className="capitalize px-3 py-1 rounded-2xl mt-5 w-full flex items-center justify-center">
                                    Generate Full summary
                                </button>
                            </div>
                        </div>
                        <div className="bg-(--blue)/90 border border-(--gray)/10 hover:border-(--gray)/20 duration-300 w-[300px] h-[200px] rounded-2xl p-[20px]">
                            <p className="text-[16px] font-normal text-(--white)/80 capitalize">Quick actions</p>
                            <div className="flex flex-col gap-5 mt-5">
                                <p className="text-[14px] font-normal text-(--white)">Export as PDF</p>
                                <p onClick={shareNote} className="text-[14px] cursor-pointer font-normal text-(--white)">Share Note</p>
                                <p onClick={deleteNote} className="text-[14px] font-normal text-red-500 cursor-pointer capitalize">Delete note</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default NotePages