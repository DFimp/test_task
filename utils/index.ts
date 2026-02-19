export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}
