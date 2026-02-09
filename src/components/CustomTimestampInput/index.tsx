import React, { FC } from 'react';
import { TextField, TextFieldProps } from "@mui/material";

type CustomTimestampInputProps = TextFieldProps & {
  value: string;
}

const CustomTimestampInput: FC<CustomTimestampInputProps> = (props) => {
  const { value, disabled, ...restProps } = props;

  return (
    <TextField type="datetime-local" size="small" value={value} InputProps={{ readOnly: disabled }} fullWidth {...restProps} />
  );
};

export default CustomTimestampInput;