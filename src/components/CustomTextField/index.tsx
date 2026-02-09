import React, { FC } from 'react';
import { TextField, TextFieldProps } from "@mui/material";

type CustomTextFieldProps = TextFieldProps & {
  value: string;
}

const CustomTextField: FC<CustomTextFieldProps> = (props) => {
  const { value, disabled, ...restProps } = props;

  return (
    <TextField size="small" value={value} InputProps={{ readOnly: disabled }} fullWidth {...restProps} />
  );
};

export default CustomTextField;