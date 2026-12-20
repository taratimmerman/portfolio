export function getBasename(baseUrl: string): string {
  return baseUrl === "/" ? "/" : baseUrl.replace(/\/$/, "");
}
