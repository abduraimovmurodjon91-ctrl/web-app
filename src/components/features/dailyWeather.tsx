interface Props {
  when: string,
  img: string,
  description: string,
  temperature: string,
  max_temp:number | string
  min_temp:number| string
}
const DailyWeather = ({ when, img, description,max_temp,min_temp}: Props) => {
  return (
    <div className=" bg-(--blue)/90 border border-(--gray)/10 hover:border-(--gray)/20 duration-300 rounded-xl p-[12px] h-23 w-[1150px]">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h3 className="text-(--white) font-medium text-[18px]">{when}</h3>
          <img className="w-20 h-20" src={img} alt="" />
          <p className="text-[16px] font-medium capitalize text-(--gray)">{description}</p>
        </div>
        <div className="flex gap-3 items-center">
          <span className="text-(--white) flex gap-2 items-center font-medium text-[20px]"><p className="text-(--gray) text-[14px] font-medium">H:</p> {max_temp}</span>
          <span className="text-(--gray) font-medium flex gap-2 items-center text-[20px]"><p className="text-(--gray) text-[14px] font-medium">L:</p> {min_temp}</span>
        </div>
      </div>
    </div>
  )
}

export default DailyWeather