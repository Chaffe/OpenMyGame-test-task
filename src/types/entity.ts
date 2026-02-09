export const STATUS_VALUES = ["active", "inactive", "draft"] as const;
export type StatusEnum = (typeof STATUS_VALUES)[number];

export interface MetadataFlags {
  archived: boolean;
  visible: boolean;
}

export interface Metadata {
  owner: string;
  priority: number;
  flags: MetadataFlags;
}

export interface TableRow {
  id: string;
  name: string;
  status: StatusEnum;
  count: number;
  price: number;
  created_at: string | null;
  updated_at: string | null;
  tags: string[];
  metadata: Metadata;
}

export type FieldType =
  | "string"
  | "number"
  | "enum"
  | "timestamp"
  | "array"
  | "object";

export interface ColumnConfig {
  name: keyof TableRow;
  label: string;
  type: FieldType;
  enumValues?: readonly string[];
  editable: boolean;
  minWidth?: number;
}

export const COLUMNS: ColumnConfig[] = [
  { name: "id", label: "ID", type: "string", editable: false, minWidth: 100 },
  { name: "name", label: "Name", type: "string", editable: true, minWidth: 160 },
  {
    name: "status",
    label: "Status",
    type: "enum",
    enumValues: STATUS_VALUES,
    editable: true,
    minWidth: 100,
  },
  { name: "count", label: "Count", type: "number", editable: true, minWidth: 90 },
  { name: "price", label: "Price", type: "number", editable: true, minWidth: 100 },
  {
    name: "created_at",
    label: "Created at",
    type: "timestamp",
    editable: true,
    minWidth: 170,
  },
  {
    name: "updated_at",
    label: "Updated at",
    type: "timestamp",
    editable: true,
    minWidth: 170,
  },
  { name: "tags", label: "Tags", type: "array", editable: true, minWidth: 160 },
  {
    name: "metadata",
    label: "Metadata",
    type: "object",
    editable: true,
    minWidth: 200,
  },
];
