import Icon from "@/components/features/icon"
import Title from "@/components/features/title"
import { Music, ChevronRight } from "lucide-react"
import { useNavigate } from "react-router-dom"

const HomeMusic = () => {
    const navigate = useNavigate()
    return (
        <div onClick={() => navigate("/dashboard/music")} className="w-[440px] relative h-[250px] relative bg-(--blue)/90 p-[20px] border-(--gray)/10 border-2  duration-300 hover:border-(--gray)/30 rounded-2xl">
            <div className="flex justify-between">
                <div className="flex gap-2 items-center">
                    <Icon icon={<Music />} className="bg-blue-800/20 text-blue-400" />
                    <Title title="Music" />
                </div>
                <span className="text-(--white)"><ChevronRight /></span>
            </div>
            <div className="mt-5 flex gap-3 items-center">
                <div className="w-14 h-14 rounded-lg bg-(--blue-hover)/50"></div>
                <div>
                    <h3 className="font-medium text-[14px] text-(--white) capitalize">lo-fi beast</h3>
                    <p className="text-(--gray) font-medium text-[14px] capitalize">Ambient Sounds</p>
                </div>
            </div>
            <span className="border-b-2 w-20  border-(--blue-hover)/50"></span>
        </div>
    )
}

export default HomeMusic