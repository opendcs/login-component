import type { FC } from "react";
import type { ButtonProps } from "./loginoption.types";


const Button: FC<ButtonProps> = ({ message}) => {
    return (<div>{message}</div>);
};



export default Button;