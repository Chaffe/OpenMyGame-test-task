import React, { FC } from 'react';
import { TextField, TextFieldProps } from "@mui/material";

type CustomNumberInputProps = TextFieldProps & {
  value: string;
}

const CustomNumberInput: FC<CustomNumberInputProps> = (props) => {
  const { value, disabled, ...restProps } = props;

  return (
    <TextField type="number" size="small" value={value} InputProps={{ readOnly: disabled }} fullWidth {...restProps} />
  );
};

export default CustomNumberInput;