import React, { useState } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow as MuiTableRow,
} from "@mui/material";
import CustomTableCell from "./CustomTableCell";
import {COLUMNS, TableRow} from "../../types/entity";
import {useGetProductsQuery} from "../../api/productsApi";
import styles from "./ProductsTable.module.scss";

const ProductsTable = () => {
  const [activeCell, setActiveCell] = useState<{
    rowId: string;
    column: keyof TableRow;
  } | null>(null);

  const handleActivateCell = (rowId: string, column: keyof TableRow) => {
    setActiveCell({ rowId, column });
  };

  const { data: products = [] } = useGetProductsQuery();

  return (
    <TableContainer component={Paper} elevation={1} className={styles.tableContainer}>
      <Table size="small" stickyHeader>
        <TableHead>
          <MuiTableRow>
            {COLUMNS.map((col) => (
              <TableCell
                key={col.name}
                sx={{
                  fontWeight: 600,
                  backgroundColor: "grey.100",
                  minWidth: col.minWidth,
                }}
                scope="col"
              >
                {col.label}
              </TableCell>
            ))}
          </MuiTableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => {
            return (
              <MuiTableRow key={product.id} hover sx={{ verticalAlign: "top" }}>
                {COLUMNS.map((column) => {
                  return (
                    <CustomTableCell
                      key={column.name}
                      productId={product.id}
                      column={column}
                      defaultValue={product[column.name]}
                      isActive={
                        activeCell?.rowId === product.id &&
                        activeCell?.column === column.name
                      }
                      onActivate={() => handleActivateCell(product.id, column.name)}
                    />
                  )
                })}
              </MuiTableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductsTable;