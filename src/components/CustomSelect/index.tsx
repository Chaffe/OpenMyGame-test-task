import React, { FC } from "react";
import {
  FormControl,
  MenuItem,
  Select,
  SelectChangeEvent,
  SelectProps,
} from "@mui/material";

type CustomSelectProps = Omit<SelectProps, "value" | "onChange"> & {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  error?: boolean;
  "aria-label"?: string;
};

const CustomSelect: FC<CustomSelectProps> = (props) => {
  const {
    value,
    options,
    onChange,
    onKeyDown,
    error,
    "aria-label": ariaLabel,
    ...restProps
  } = props;

  const handleChange = (e: SelectChangeEvent<string>) => {
    onChange(e.target.value as string);
  };

  return (
    <FormControl size="small" fullWidth error={error} variant="outlined">
      <Select
        value={value}
        onChange={handleChange}
        onKeyDown={onKeyDown}
        aria-label={ariaLabel}
        autoFocus
        sx={{ fontSize: "inherit" }}
        {...restProps}
      >
        {options.map((opt) => (
          <MenuItem key={opt} value={opt}>
            {opt}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CustomSelect;