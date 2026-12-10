// Serves the static site and sends www.ahammadali.tech to the main domain.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:" || url.hostname.startsWith("www.")) {
      url.protocol = "https:";
      url.hostname = url.hostname.replace(/^www\./, "");
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/google1844ee57d795da4b.html") {
      return new Response("google-site-verification: google1844ee57d795da4b.html", { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    return env.ASSETS.fetch(request);
  },
};
