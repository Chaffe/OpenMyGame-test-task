import React, { FC, useState, useEffect, KeyboardEvent, ChangeEvent } from "react";
import { TableCell } from "@mui/material";
import { ColumnConfig } from "../../types/entity";
import CustomSelect from "../../components/CustomSelect";
import CustomJsonInput from "../../components/CustomJsonInput";
import CustomTextField from "../../components/CustomTextField";
import CustomNumberInput from "../../components/CustomNumberInput";
import CustomTimestampInput from "../../components/CustomTimestampInput";
import { validateByType } from "../../utils/validation";
import { UpdateProductPayload, useUpdateProductMutation } from "../../api/productsApi";
import styles from "./ProductsTable.module.scss";

interface TableCellProps {
  productId: string;
  column: ColumnConfig;
  defaultValue: unknown;
  isActive: boolean;
  onActivate: () => void;
}

const CustomTableCell: FC<TableCellProps> = (props) => {
  const { productId, column, defaultValue, isActive, onActivate } = props;

  const [value, setValue] = useState<any>(defaultValue);
  const [draftValue, setDraftValue] = useState<any>(defaultValue);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [updateProduct] = useUpdateProductMutation();

  useEffect(() => {
    if (!isActive) {
      setDraftValue(value);
      setValidationError(null);
    }
  }, [isActive, value]);

  const handleCellClick = () => {
    if (!column.editable || isActive) return;
    onActivate();
    setValidationError(null);
  };

  const getCellValue = (raw: any): string => {
    const cellValue = isActive ? draftValue : raw;

    if (cellValue === null || cellValue === undefined || cellValue === "") {
      return "";
    }

    if (column.type === "timestamp") {
      const date = new Date(cellValue);
      if (Number.isNaN(date.getTime())) return "";

      const pad = (n: number) => String(n).padStart(2, "0");
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
        date.getDate()
      )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
    }

    if (column.type === "array" || column.type === "object") {
      if (typeof cellValue === "string") {
        return cellValue;
      }
      try {
        return JSON.stringify(cellValue, null, 2);
      } catch {
        return String(cellValue);
      }
    }

    return String(cellValue);
  };

  const handleCellApply = async () => {
    const validation = validateByType(column.type, draftValue);

    if (!validation.success) {
      setValidationError(validation.error);
      return;
    }

    setValue(validation.data);
    setValidationError(null);
    setSubmitSuccess(true);

    try {
      await updateProduct({
        id: productId,
        payload: { [column.name]: validation.data } as UpdateProductPayload,
      }).unwrap();
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!column.editable) return;
    e.preventDefault();
    setDraftValue(e.target.value);
  };

  const handleSelectChange = (newValue: string) => {
    if (!column.editable) return;
    setDraftValue(newValue);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!column.editable) return;

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleCellApply();
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setDraftValue(defaultValue);
      setValidationError(null);
    }
  };

  const renderTableCellContent = () => {
    const commonProps = {
      value: getCellValue(value),
      onChange: handleChange,
      onKeyDown: handleKeyDown,
      disabled: !isActive,
      error: !!validationError,
      className: submitSuccess ? styles.inputSuccess : undefined,
    };

    switch (column.type) {
      case "string":
        return (
          <CustomTextField
            {...commonProps}
            helperText={validationError ?? undefined}
          />
        );

      case "number":
        return (
          <CustomNumberInput
            {...commonProps}
            helperText={validationError ?? undefined}
          />
        );

      case "enum":
        if (!column.enumValues) return null;
        return (
          <CustomSelect
            value={getCellValue(value)}
            options={column.enumValues}
            onChange={handleSelectChange}
            onKeyDown={handleKeyDown}
            disabled={!isActive}
            error={!!validationError}
            className={submitSuccess ? styles.inputSuccess : undefined}
          />
        );

      case "timestamp":
        return (
          <CustomTimestampInput
            {...commonProps}
            helperText={validationError ?? undefined}
          />
        );

      case "array":
      case "object":
        return (
          <CustomJsonInput
            {...commonProps}
            isEditing={isActive}
            helperText={validationError ?? undefined}
          />
        );

      default:
        return (
          <CustomTextField
            {...commonProps}
            helperText={validationError ?? undefined}
          />
        );
    }
  };

  return (
    <TableCell
      className={`${styles.cell} ${
        isActive ? styles.cellEditing : styles.cellReadOnly
      }`}
      onMouseDownCapture={handleCellClick}
    >
      <div
        className={styles.cellInner}
        onKeyDown={(e) => handleKeyDown(e as unknown as KeyboardEvent)}
      >
        {renderTableCellContent()}
      </div>
    </TableCell>
  );
};

export default CustomTableCell;