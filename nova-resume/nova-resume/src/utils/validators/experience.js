import { required, dateRange, maxLength } from "./rules";

export function validateExperience(items = []) {
  return items.reduce((errors, item, i) => {
    const message =
      required(item.title, "Experience title") ||
      dateRange(item.from, item.to) ||
      maxLength(item.details, 600);
    if (message) errors[i] = message;
    return errors;
  }, {});
}
