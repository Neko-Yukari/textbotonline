export function encodeBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  // Avoid spreading a large input into a single function call.
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

export function decodeBase64(text) {
  const bytes = Uint8Array.from(atob(text), (char) => char.charCodeAt(0));
  // Preserve a leading U+FEFF and reject malformed UTF-8 instead of losing data.
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
}
