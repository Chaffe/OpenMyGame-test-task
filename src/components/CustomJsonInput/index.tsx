import React, { FC } from 'react';
import { TextField, TextFieldProps } from "@mui/material";

type CustomJsonInputProps = TextFieldProps & {
  value: string;
  isEditing: boolean;
  error?: boolean;
  multiline?: boolean;
  "aria-label"?: string;
}

const CustomJsonInput: FC<CustomJsonInputProps> = (props) => {
  const {
    value,
    isEditing,
    error,
    multiline = true,
    disabled,
    ...restProps
  } = props;

  return (
    <TextField
      size="small"
      fullWidth
      multiline={multiline}
      // minRows={isEditing ? 3 : 1}
      // maxRows={isEditing ? 8 : 1}
      minRows={3}
      maxRows={8}
      value={value}
      error={error}
      variant="outlined"
      placeholder="Valid JSON"
      InputProps={{ readOnly: disabled }}
      {...restProps}
    />
  );
};

export default CustomJsonInput;