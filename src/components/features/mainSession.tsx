interface Props {
    value:number,
    text:string
}
const MainSession = ({value,text}:Props) => {
  return (
    <div className="flex flex-col w-43 h-15 rounded-xl border-2 border-(--gray)/20 hover:border-(--gray)/30 duration-300  items-center justify-center">
        <span className="text-(--blue-hover)/80">{value}</span>
        <h3 className="text-(--white)/50">{text}</h3>
    </div>
  )
}

export default MainSession