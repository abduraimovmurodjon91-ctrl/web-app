interface Props {
    weather:string,
    value:number,
    sels:string
    className:string
    icon:any
}
const WeatherMainCard = ({weather,value,sels,className,icon}:Props) => {
  return (
    <div className="w-70 h-30 bg-(--blue)/90 p-[15px] rounded-xl">
      <div className="flex flex-col gap-3">
        <span className={`${className} flex gap-2 text-[14px] font-medium`}>{icon}{weather}</span>
        <h3 className="text-(--white) text-2xl font-medium ">{value}{sels}</h3>
      </div>
    </div>
  )
}

export default WeatherMainCard