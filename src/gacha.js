import GIFTS from "./gifts.json";

export { GIFTS };

// 結果表示とSlack投稿で使う1行の名前
export const label = (g) => g.name + (g.note ? `（${g.note}）` : "");

export const COLORS = ["#e63946", "#2a9df4", "#2ec27e", "#9b5de5", "#ff8c1a"];
const STATE_KEY = "state";

// Secret PEOPLE: {"合言葉":{"name":"なまえ","slack":"その人のtimesのWebhook URL"}, ...}
export function people(env) {
  try { return JSON.parse(env.PEOPLE || "{}"); } catch { return {}; }
}

export function isPerson(ppl, k) {
  return typeof k === "string" && Object.hasOwn(ppl, k) && typeof ppl[k]?.name === "string";
}

export async function load(env) {
  const st = await env.GACHA.get(STATE_KEY, "json");
  return st && st.caps && st.res ? st : { caps: {}, res: {} };
}

export async function save(env, st) {
  await env.GACHA.put(STATE_KEY, JSON.stringify(st));
}

export function json(body, status = 200) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

// クライアントに返す状態（未開封カプセルの中身は返さない）
export function view(st, k, ppl) {
  const otherKey = Object.keys(ppl).find((x) => x !== k);
  return {
    gifts: GIFTS,
    name: ppl[k].name,
    other: otherKey ? ppl[otherKey].name : null,
    otherDone: otherKey ? st.res[otherKey] != null : false,
    mine: st.res[k] != null ? label(GIFTS[st.res[k]]) : null,
    mineId: st.res[k] ?? null,
    caps: COLORS.map((color, id) => ({ id, color })).filter((c) => st.caps[c.id] == null),
  };
}
