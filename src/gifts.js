// ガチャの中身（公開してよい）
// name: 一覧で大きく出す名前 / note: 一覧で小さく出す注釈 / icon: 一覧のアイコン
export const GIFTS = [
  { icon: "🎬", name: "TOHOシネマズ ギフト", note: "映画1本+ポップコーンくらい" },
  { icon: "🍗", name: "ケンタッキーギフト", note: "" },
  { icon: "🎮", name: "「ギルド探求団へようこそ！」", note: "Steamギフト" },
  { icon: "🍜", name: "ラーメン一杯おごる", note: "" },
  { icon: "🍞", name: "シュトーレン", note: "" },
];

// 結果表示とSlack投稿で使う1行の名前
export const label = (g) => g.name + (g.note ? `（${g.note}）` : "");
