import type { FC } from "react";
import type { ButtonProps } from "./loginoption.types";


const Button: FC<ButtonProps> = ({ scheme}) => {
    return (<div>{scheme.display}</div>);
};



export default Button;