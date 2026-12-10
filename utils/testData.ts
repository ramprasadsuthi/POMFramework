const runId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`.toUpperCase();

export function uniqueRecordId(prefix: string) {
  return `PW${prefix}${runId}`;
}
