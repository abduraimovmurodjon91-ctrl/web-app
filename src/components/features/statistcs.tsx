interface Props {
    className: string,
    value: number,
    text: string,
    classText:string
}
const Statistics = ({ className, value, text,classText }: Props) => {
    return (
        <div className={`h-23 rounded-xl w-full px-3 py-4 ${className}`}>
            <div className="flex flex-col gap-1">
                <h3 className={`text-3xl font-medium ${classText}`}>{value}</h3>
                <span className="text-(--gray) capitalize font-medium text-lg">{text}</span>
            </div>

        </div>
    )
}

export default Statistics