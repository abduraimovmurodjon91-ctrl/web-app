interface Props {
    text: string | undefined
}
const DialogMain = ({ text }: Props) => {
    return (
        <div className='w-auto inline-block rounded-2xl p-[10px] roundde-xl h-8  bg-indigo-700/60'>
            <h3 className='text-(--white) capitalize font-medium text-xs'>{text}</h3>
        </div>
    )
}

export default DialogMain