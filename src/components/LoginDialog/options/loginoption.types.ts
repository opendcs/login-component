
export interface LoginOptionProps {
    type: string;
    /* eslint-disable  @typescript-eslint/no-explicit-any */
    [x:string]: any; 
}

export interface ButtonProps extends LoginOptionProps {
  message: string;
}


export interface FormProps extends LoginOptionProps {
    message: string;
}
