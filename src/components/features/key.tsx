interface Props {
    text:string
}
const Key = ({text}:Props) => {
  return (
    <div className="flex gap-2 items-center">
        <span className="bg-violet-500 w-1 h-1 rounded-full"></span>
        <p className="text-(--gray) font-medium text-xs">{text}</p>
    </div>
  )
}

export default Key