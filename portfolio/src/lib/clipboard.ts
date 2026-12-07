export async function copyTextToClipboard(
  text: string,
  clipboard?: Pick<Clipboard, "writeText">
): Promise<boolean> {
  const target =
    clipboard ??
    (typeof navigator !== "undefined" ? navigator.clipboard : undefined);

  if (!target || typeof target.writeText !== "function") {
    return false;
  }

  try {
    await target.writeText(text);
    return true;
  } catch {
    return false;
  }
}
