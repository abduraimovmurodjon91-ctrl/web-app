interface Props {
    icon: any,
    voice?: string,
    className: string
    onClick?: () => void
    isActive?: boolean
}
const FocuSound = ({ icon, voice, className, onClick, isActive }: Props) => {
    return (
        <div onClick={onClick} className={`${className} flex flex-col cursor-pointer items-center justify-center rounded-xl px-3 py-1 ${isActive ? "bg-violet-500 border-violet-500" : "bg-(--blue)/90"}  `}>
            <div className="flex flex-col  gap-2 items-center justify-center">
                <span>{icon}</span>
                <span className="text-(--white) font-normal text-[14px]">{voice}</span>
            </div>
        </div>
    )
}

export default FocuSound