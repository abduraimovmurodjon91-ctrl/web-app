interface Props {
    icon:any,
    text:string
}
const FocusCard = ({icon,text}:Props) => {
  return (
    <div className="flex gap-3 w-auto duration-300 hover:bg-indigo-400 px-2 py-2 rounded-2xl">
        <span className="text-(--white)">{icon}</span>
        <p className="text-[16px] font-medium text-(--white) capitalize">{text}</p>
    </div>
  )
}

export default FocusCard