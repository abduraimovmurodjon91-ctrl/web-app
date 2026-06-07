import Icon from "@/components/features/icon"
import Title from "@/components/features/title"
import { Clock, ChevronRight } from "lucide-react"
import { useNavigate } from "react-router-dom"


const Pomidoro = () => {
    const navigate = useNavigate()
    return (
        <div onClick={() => navigate("/dashboard/focus")} className="w-[440px] relative h-[250px] relative bg-(--blue)/90 p-[20px] border-(--gray)/10 border-2 group duration-300 hover:border-(--gray)/30 rounded-2xl">
            <div className="flex justify-between">
                <div className="flex gap-2 items-center">
                    <Icon icon={<Clock />} className="bg-red-400/30 text-red-600" />
                    <Title title="Focus Timer" />
                </div>
                <span className="text-(--white)"><ChevronRight /></span>
            </div>
            <div className="flex items-center justify-center mt-7 flex-col gap-2">
                <h3 className="text-(--white) font-medium text-2xl">25:00</h3>
                <h3 className="text-(--gray) font-medium text-[16px]">Ready to Start</h3>
            </div>
            <div className="flex justify-between mt-8 gap-1">
                <div className="w-[200px] h-12 flex items-center justify-center flex-col gap-1 bg-(--blue-hover)/50 rounded-sm">
                    <p className="text-(--white) font-medium text-[14px]">4</p>
                    <span className="font-medium text-(--gray) text-[14px]">Today</span>
                </div>
                <div className="w-[200px] h-12 flex items-center justify-center flex-col gap-1 bg-(--blue-hover)/50 rounded-sm">
                    <p className="text-(--white) font-normal text-xs">28</p>
                    <span className="font-normal text-(--gray) text-xs">This week</span>
                </div>
            </div>
        </div>
    )
}

export default Pomidoro