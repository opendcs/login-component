import type { FC } from "react";
import type { FormProps } from "./loginoption.types";

const Form: FC<FormProps> = ({message}) => {
    return (
        <div>
            <h1>{message}</h1>
            Username: <input type="text" name="username"/>
            Password: <input type="password" name="password"/>
        </div>
    )
}

export default Form;