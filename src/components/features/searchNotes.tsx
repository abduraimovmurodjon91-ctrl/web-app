import { FileText } from "lucide-react"
interface Props {
    text: string,
    subtitle: string,
    category: string,
    date: string
    onClick: () => void
    content:string
}

const SearchNotes = ({ text, subtitle, category, date,content, onClick }: Props) => {
    return (
        <div onClick={onClick} className="bg-(--blue-hover)/20 px-3 py-3 rounded-2xl">
            <div className="flex gap-2 items-center">
                <span className="text-(--white)"><FileText size={20} /></span>
                <p className="text-(--white) font-medium text-[14px] capitalize">{text}</p>
            </div>
            <p className="mt-1 text-xs w-full font-medium text-(--gray)">{subtitle}</p>
            <p className="mt-1 text-xs text-(--gray)/60 line-clamp-2">{content}</p>
            <div className="flex justify-between mt-2 items-center">
                <span className="texrt-xs capitalize font-medium text-(--gray)">{category}</span>
                <p className="text-(--gray) font-medium text-xs">{date}</p>
            </div>
        </div>
    )
}

export default SearchNotes