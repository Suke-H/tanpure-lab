// OGPの og:url / og:image を、開かれたドメイン（本番 or テスト）に合わせる
export async function onRequest({ request, next }) {
  const res = await next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  const origin = new URL(request.url).origin;
  return new HTMLRewriter()
    .on('meta[property="og:url"], meta[property="og:image"]', {
      element(el) {
        const path = new URL(el.getAttribute("content")).pathname;
        el.setAttribute("content", origin + path);
      },
    })
    .transform(res);
}
