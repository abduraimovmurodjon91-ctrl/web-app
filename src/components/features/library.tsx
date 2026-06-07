import { Heart } from "lucide-react"
interface Props {
    number: number,
    image: string,
    author: string,
    sound: string,
    category: string,
    time: string | number
    onFavourite?: () => void
}
const Library = ({ number, image, author, sound, category, time, onFavourite }: Props) => {
    return (
        <div className="px-5 py-3 border border-(--blue)/90 hover:border-(--blue-hover)/60 duration-300 rounded-xl">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <span className="text-(--gray) font-medium text-[14px]">{number}</span>
                    <img className="w-10 h-10 rounded-xl" src={image} alt="" />
                    <div className="flex flex-col">
                        <span className="capitalize text-(--white) font-medium text-[16px]">{sound}</span>
                        <p className="text-(--gray) capitalize font-medium text-[14px]">{author}</p>
                    </div>
                </div>
                <div className="flex gap-10">
                    <h3 className="text-(--gray) font-medium text-[14px]">{category}</h3>
                    <span className="text-(--gray) font-medium text-[14px]">{time}</span>
                    <p className="text-(--white)"><Heart onClick={onFavourite} /></p>
                </div>
            </div>
        </div>
    )
}

export default Library