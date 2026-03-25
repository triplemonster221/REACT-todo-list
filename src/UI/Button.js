const Button = (props) => {
    const {onClick, children, title, disabled = false} = props
    return ( <button {...props}  onClick={onClick} title={title}  disabled={disabled}>{children}</button> );
}
 
export default Button;