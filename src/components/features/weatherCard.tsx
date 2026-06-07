interface Props {
    when: string,
    weatherImg?: string,
    temperature: string
}


const WeatherCard = ({ when, weatherImg, temperature }: Props) => {
    return (
        <div className="flex flex-col gap-2 items-center">
            <h1 className="text-[16px] capitalize text-(--white)">{when}</h1>
            <img className="w-[32px] h-[32px]" src={weatherImg} alt="" />
            <span className="text-white/30 font-medium text-[16px]">{temperature}</span>
        </div>
    )
}

export default WeatherCard