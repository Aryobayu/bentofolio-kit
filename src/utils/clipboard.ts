/**
 * Menyalin teks ke clipboard dengan fallback untuk browser/konteks lama.
 * Mengembalikan `true` jika teks berhasil disalin.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* lanjut ke fallback di bawah */
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded =
      typeof document.execCommand === "function" && document.execCommand("copy");
    textarea.remove();
    return succeeded;
  } catch {
    return false;
  }
}
