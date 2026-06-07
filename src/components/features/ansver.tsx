interface Props {
  text: string,
  date: string
}
const Ansver = ({ text, date }: Props) => {
  return (
    <div className="flex gap-2 items-start justify-end w-full">
      <div className="max-w-max w-auto rounded-xl h-auto inline-block px-3 py-4 bg-(--blue-hover)/40 border-2 border-(--gray)/20">
        <h3 className="text-(--white) font-medium text-[14px]">{text}</h3>
        <p className="text-(--gray) font-medium text-[14px]">{date}</p>
      </div>
    </div>
  )
}

export default Ansver