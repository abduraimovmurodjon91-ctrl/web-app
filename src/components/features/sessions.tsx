interface Props {
    text:string,
    value:number
}
const Sessions = ({text,value}:Props) => {
  return (
    <div className="flex justify-between">
        <h3 className="text-white/30 font-medium text-lg">{text}</h3>
        <p className="text-lg font-medium text-(--white)">{value}</p>
    </div>
  )
}

export default Sessions