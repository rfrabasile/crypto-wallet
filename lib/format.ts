export function truncateAddress(value: string, chars = 4): string {
  if (!value) return "";
  if (value.length <= chars * 2 + 3) return value;
  return `${value.slice(0, chars + 2)}…${value.slice(-chars)}`;
}
