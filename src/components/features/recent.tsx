import type { IconNode } from "lucide-react"

interface Props {
    icon: IconNode,
    text: string,
    subtitle: string
}
const Recent = ({ icon, text, subtitle }: Props) => {
    return (
        <div className="flex gap-2 items-center bg-black/30 rounded-2xl w-auto px-3 py-2 h-17">
            <div>
                <span className="text-(--white)">{icon}</span>
            </div>
            <div className="flex flex-col gap-2 items-center">
                <p className="text-(--white)/70 text-[16px] font-medium">{text}</p>
                <span className="text-(--white)/30 font-medium text-[16px]">{subtitle}</span>
            </div>
        </div>
    )
}

export default Recent