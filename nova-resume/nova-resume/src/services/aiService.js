import { request } from "./http";

export async function suggest(section, text) {
  const { result } = await request("/api/ai/suggest", { section, text });
  return result;
}
