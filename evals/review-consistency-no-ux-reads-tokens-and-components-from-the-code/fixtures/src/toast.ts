export function showToast(message: string): void {
  document.dispatchEvent(new CustomEvent("toast", { detail: { message } }));
}
