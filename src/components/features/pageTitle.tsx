interface Props{
    title:string
    subtitle?:string
}
const PageTitle = ({title,subtitle}:Props) => {
  return (
    <div className="flex flex-col gap-1">
        <h1 className="text-4xl text-(--white) font-medium capitalize">{title}</h1>
        <p className="text-(--gray) font-medium text-[16px]">{subtitle}</p>
    </div>
  )
}

export default PageTitle