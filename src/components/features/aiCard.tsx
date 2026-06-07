interface Props {
    icon: any,
    text: string
    onClick:() => void
}
const AiCard = ({ icon, text,onClick }: Props) => {
    return (
        <div onClick={onClick} className="w-auto inline-block h-10 bg-(--blue)/90 border-2 border-(--gray)/10 hover:bg-(--blue-hover)/30 px-4 duration-300 py-1 rounded-xl">
            <div className="flex gap-3 items-center">
                <span className="text-(--white) ">{icon}</span>
                <span className="text-(--white) font-normal text-[16px] capitalize">{text}</span>
            </div>
        </div>
    )
}

export default AiCard