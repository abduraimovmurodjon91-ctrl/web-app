interface Props {
    icon:any
    className?:string
}
const Icon = ({icon,className}:Props) => {
  return (
    <div className={`${className} w-10 h-10 rounded-[15px] flex items-center justify-center `}>
        <span className={``}>{icon}</span>
    </div>
  )
}

export default Icon