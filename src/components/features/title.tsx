interface Props {
    title:string
}
const Title = ({title}: Props) => {
  return (
    <h1 className="font-semibold capitalize text-xl text-(--white)">
        {title}
    </h1>
  )
}

export default Title