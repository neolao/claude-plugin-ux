export function showToast(message: string, undo?: () => void): void {
  document.dispatchEvent(new CustomEvent("toast", { detail: { message, undo } }));
}
