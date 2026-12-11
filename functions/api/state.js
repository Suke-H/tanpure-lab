import { people, isPerson, load, view, json } from "../../src/gacha.js";

export async function onRequestGet({ request, env }) {
  const k = new URL(request.url).searchParams.get("k") || "";
  const ppl = people(env);
  if (!isPerson(ppl, k)) return json({ error: "unknown" }, 404);
  return json(view(await load(env), k, ppl));
}
