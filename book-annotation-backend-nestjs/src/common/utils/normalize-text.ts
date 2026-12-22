const BYTE_ORDER_MARK = 0xfeff;
const WINDOWS_OR_OLD_MAC_LINE_BREAK = /\r\n?/g;

// normalizes editions text once, before it is stored in db
export function normalizeText(raw: string): string {
  // removes the BOM invisible character
  const withoutBom = raw.charCodeAt(0) === BYTE_ORDER_MARK ? raw.slice(1) : raw;
  // replaces line breaks with `\n` and trims whitespace from the end of the text
  return withoutBom.replace(WINDOWS_OR_OLD_MAC_LINE_BREAK, '\n').trimEnd();
}
