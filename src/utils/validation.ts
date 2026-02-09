import { z } from "zod";
import type { FieldType } from "../types/entity";
import { STATUS_VALUES } from "../types/entity";

const statusSchema = z.enum(STATUS_VALUES);

export const validateString = (
  value: unknown
): { success: true; data: string } | { success: false; error: string } => {
  if (value === null || value === undefined) {
    return { success: true, data: "" };
  }
  const s = String(value).trim();
  return { success: true, data: s };
};

export const validateNumber = (
  value: unknown
): { success: true; data: number } | { success: false; error: string } => {
  if (value === null || value === undefined || value === "") {
    return { success: false, error: "Value is required" };
  }
  const num = Number(value);
  if (Number.isNaN(num)) {
    return { success: false, error: "Enter a valid number" };
  }
  return { success: true, data: num };
};

export const validateEnum = (
  value: unknown
): { success: true; data: string } | { success: false; error: string } => {
  const result = statusSchema.safeParse(value);
  if (result.success) return { success: true, data: result.data };
  return {
    success: false,
    error: `Allowed values: ${STATUS_VALUES.join(", ")}`,
  };
};

export const validateTimestamp = (
  value: unknown
): { success: true; data: string | null } | { success: false; error: string } => {
  if (value === null || value === undefined || value === "") {
    return { success: true, data: null };
  }
  const str = String(value).trim();
  const date = new Date(str);
  if (Number.isNaN(date.getTime())) {
    return {
      success: false,
      error: "Invalid date/time format (expected ISO)",
    };
  }
  return { success: true, data: date.toISOString() };
};

const arrayOfStringsSchema = z.array(z.string());

export const validateArray = (
  value: unknown
): { success: true; data: string[] } | { success: false; error: string } => {
  if (value === null || value === undefined || value === "") {
    return { success: false, error: "Enter a JSON array of strings" };
  }
  let parsed: unknown;
  if (typeof value === "string") {
    try {
      parsed = JSON.parse(value);
    } catch {
      return { success: false, error: "Invalid JSON" };
    }
  } else {
    parsed = value;
  }
  const result = arrayOfStringsSchema.safeParse(parsed);
  if (result.success) return { success: true, data: result.data };
  return {
    success: false,
    error:
      result.error.errors.map((e) => e.message).join("; ") ||
      "Array of strings expected",
  };
};

const jsonObjectSchema = z.record(z.unknown());

export const validateObject = (
  value: unknown
): { success: true; data: Record<string, unknown> } | { success: false; error: string } => {
  if (value === null || value === undefined || value === "") {
    return { success: false, error: "Enter a JSON object" };
  }
  let parsed: unknown;
  if (typeof value === "string") {
    try {
      parsed = JSON.parse(value);
    } catch {
      return { success: false, error: "Invalid JSON" };
    }
  } else {
    parsed = value;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return {
      success: false,
      error: "Object (not an array) expected",
    };
  }
  const result = jsonObjectSchema.safeParse(parsed);
  if (result.success)
    return { success: true, data: result.data as Record<string, unknown> };
  return {
    success: false,
    error:
      result.error.errors.map((e) => e.message).join("; ") ||
      "Validation error",
  };
};

export const validateByType = (
  type: FieldType,
  value: unknown
): { success: true; data: unknown } | { success: false; error: string } => {
  switch (type) {
    case "string":
      return validateString(value);
    case "number":
      return validateNumber(value);
    case "enum":
      return validateEnum(value);
    case "timestamp":
      return validateTimestamp(value);
    case "array":
      return validateArray(value);
    case "object":
      return validateObject(value);
    default:
      return { success: false, error: "Unknown field type" };
  }
};