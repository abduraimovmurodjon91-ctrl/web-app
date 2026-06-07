import Title from "@/components/features/title"

const Progress = () => {
    return (
        <div className="w-[440px] relative h-[250px] relative bg-(--blue)/90 p-[20px] border-(--gray)/10 border-2  duration-300 hover:border-(--gray)/30 rounded-2xl">
            <Title title="Toda's Progress" />
            <div className="flex flex-col gap-3 mt-8">
                <div className="flex justify-between">
                    <h3 className="text-[14px] font-medium text-(--gray)">Focus Time</h3>
                    <p className="text-(--white) font-medium text-[14px]">2h 35min</p>
                </div>
                <div className="flex justify-between">
                    <h3 className="text-[14px] font-medium text-(--gray)">Tasks Completed</h3>
                    <p className="text-(--white) font-medium text-[14px]">3/8</p>
                </div>
                <div className="flex justify-between">
                    <h3 className="text-[14px] font-medium text-(--gray)">Daily Goal</h3>
                    <p className="text-(--white) font-medium text-[14px]">68%</p>
                </div>
            </div>
        </div>
    )
}

export default Progress