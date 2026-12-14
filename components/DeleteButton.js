"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton({ id }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this expense?")) return;

    try {
      const response = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
      if (!response.ok) {
        const { error } = await response.json();
        alert(error || "Failed to delete expense.");
        return;
      }

      router.refresh();
    } catch (error) {
      console.error("Failed to delete expense:", error);
      alert("Could not delete the expense. Please try again.");
    }
  }
  return (
    <button onClick={handleDelete} className="link-button danger">
      Delete
    </button>
  );
}
