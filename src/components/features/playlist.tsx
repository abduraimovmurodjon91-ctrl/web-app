interface Props {
    image: string,
    author: string,
    music: string
    onClick: () => void
}
const Playlist = ({ image, author, music, onClick }: Props) => {
    return (
        <div onClick={onClick} className="cursor-pointer">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12">
                    <img className="w-full h-full rounded-xl" src={image} alt="" />
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="text-[16px] font-medium text-(--white)">{author}</span>
                    <p className="text-xs font-normal text-(--gray)">{music}</p>
                </div>
            </div>
        </div>
    )
}

export default Playlist