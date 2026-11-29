import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { parseApiError } from "./apiError";

interface ApplyApiErrorOptions<T extends FieldValues> {
  /** Form fields the API may report errors for. */
  fields: readonly Path<T>[];
  /** Field to attach a 409 (already exists) to. */
  conflictField?: Path<T>;
}

/**
 * Puts an API error onto a react-hook-form form: field-level errors go on their fields,
 * anything else becomes a form-level message at `errors.root.serverError`.
 */
export function applyApiError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  { fields, conflictField }: ApplyApiErrorOptions<T>,
): void {
  const { status, message, fieldErrors } = parseApiError(error);

  if (status === 409 && conflictField) {
    setError(conflictField, { type: "server", message });
    return;
  }

  let matched = false;

  for (const field of fields) {
    const fieldMessage = fieldErrors[field];

    if (fieldMessage) {
      setError(field, { type: "server", message: fieldMessage });
      matched = true;
    }
  }

  if (!matched) setError("root.serverError", { type: "server", message });
}
