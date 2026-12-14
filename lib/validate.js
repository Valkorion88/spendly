import { CATEGORIES } from "@/lib/categories";

export function validateExpense({ title, amount, category, date }) {
  if (!title || typeof title !== "string") return "Please add a title.";
  if (typeof amount !== "number" || amount <= 0) return "Please add a valid amount.";
  if (!CATEGORIES.includes(category)) return "Please select a valid category.";
  if (!date) return "Please add a valid date.";
  return null;
}