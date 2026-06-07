interface Props {
    when:string,
    img:string,
    temperature:string
}
const WeathrIcon = ({when,img,temperature}:Props) => {
  return (
    <div className="flex flex-col bg-(--blue)/90 border border-(--gray)/10 hover:border-(--gray)/20 duration-300  p-[15px] rounded-xl gap-3 items-center">
        <p className="text-(--gray) font-semibold text-lg">{when}</p>
        <img className="w-[60px] h-[60px]" src={img} alt="" />
        <span className="text-(--white) font-medium text-[16px]">{temperature}</span>
    </div>
  )
}

export default WeathrIcon