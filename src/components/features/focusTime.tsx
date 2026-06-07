interface Props {
    minute:string
    onClick: () => void
}
const FocusTime = ({minute,onClick}:Props) => {
  return (
    <div onClick={onClick} className="w-auto px-3 py-1 flex items-center justify-center inline-block h-9 rounded-xl hover:bg-(--blue-hover)/40 duration-300 bg-(--blue)/90 border-2 border-(--gray)/10">
        <span className="text-(--white) text-[14px] font-medium">{minute}</span>
    </div>
  )
}

export default FocusTime