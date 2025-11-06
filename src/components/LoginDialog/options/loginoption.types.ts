import type { Scheme } from "../../../lib/schemes/Scheme.types";

export interface LoginOptionProps {
    type: string;
    /* eslint-disable  @typescript-eslint/no-explicit-any */
    [x:string]: any; 
}

export interface ButtonProps extends LoginOptionProps {
  message: Scheme;
}


export interface FormProps extends LoginOptionProps {
    message: Scheme;
}
