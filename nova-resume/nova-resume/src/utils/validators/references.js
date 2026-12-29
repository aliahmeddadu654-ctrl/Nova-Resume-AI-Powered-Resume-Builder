import { required, dateRange, maxLength } from "./rules";

export function validateReferences(items = []) {
  return items.reduce((errors, item, i) => {
    const message =
      required(item.title, "References title") ||
      dateRange(item.from, item.to) ||
      maxLength(item.details, 600);
    if (message) errors[i] = message;
    return errors;
  }, {});
}
