import { GIFTS, label } from "../../src/gifts.js";
import { COLORS, people, isPerson, load, save, view, json } from "../../src/gacha.js";

export async function onRequestPost({ request, env, waitUntil }) {
  const { k, capsuleId } = await request.json().catch(() => ({}));
  const ppl = people(env);
  if (!isPerson(ppl, k)) return json({ error: "unknown" }, 404);

  const st = await load(env);
  if (st.res[k] != null) return json({ error: "already", ...view(st, k, ppl) }, 409);
  if (!Number.isInteger(capsuleId) || capsuleId < 0 || capsuleId >= COLORS.length || st.caps[capsuleId] != null) {
    return json({ error: "taken", ...view(st, k, ppl) }, 409);
  }

  const used = new Set(Object.values(st.res));
  const left = GIFTS.map((_, i) => i).filter((i) => !used.has(i));
  if (left.length === 0) return json({ error: "empty", ...view(st, k, ppl) }, 409);
  const g = left[crypto.getRandomValues(new Uint32Array(1))[0] % left.length];

  st.caps[capsuleId] = k;
  st.res[k] = g;
  await save(env, st);

  // 引いた本人のtimesに投稿（失敗しても結果は返す）
  const webhook = ppl[k].slack;
  if (webhook) {
    const text = `🎁 ${ppl[k].name}さんの誕生日プレゼントは「${label(GIFTS[g])}」に決まりました！`;
    waitUntil(
      fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text }),
      }).catch(() => {})
    );
  }

  return json({ gift: label(GIFTS[g]), color: COLORS[capsuleId], name: ppl[k].name, slack: !!webhook });
}
