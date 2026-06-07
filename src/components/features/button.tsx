interface Props {
    onClick?: () => void
    btnText:string,
    className:string,
    disabled?: boolean
}
const AppButton = ({onClick,btnText,className,disabled}:Props) => {
  return (
    <button disabled={disabled} onClick={onClick} className={`text-xl font-semibold text-(--white) ${className}`}>{btnText}</button>
  )
}

export default AppButton