import Icon from "@/components/features/icon"
import Title from "@/components/features/title"
import { Newspaper, ChevronRight } from "lucide-react"
import { useNavigate } from "react-router-dom"

const Notes = () => {
  const navigate = useNavigate()




  return (
    <div onClick={() => navigate("/dashboard/notes")} className="w-[440px] relative h-[250px] relative bg-(--blue)/90 p-[20px] border-(--gray)/10 border-2 group duration-300 hover:border-(--gray)/30 rounded-2xl">
      <div className=" flex justify-between">
        <div className="flex gap-2 items-center">
          <Icon icon={<Newspaper />} className="bg-violet-500 text-violet-300" />
          <Title title="Notes" />
        </div>
        <span className="text-(--white)"><ChevronRight /></span>
      </div>
      <div className="w-[400px] bg-(--blue-hover)/30 p-[6px] rounded-lg mt-5">
        <h3 className="text-(--white) font-medium text-lg">Meting notes</h3>
        <p className="text-(--gray) font-medium text-[14px]">Decesed raodmap nad priontaziaitn</p>
      </div>
      <p className="text-(--gray) text-[14px] font-medium mt-6">Last edited 2 hours ago</p>
    </div>
  )
}

export default Notes