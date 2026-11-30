const http = require("http");
const os = require("os");
const port = process.env.PORT || 3000;
const pick = (h) => ["user-agent", "x-forwarded-for", "x-real-ip", "cf-connecting-ip", "referer", "accept-language", "sec-ch-ua", "x-forwarded-host", "via"].reduce((o, k) => (h[k] ? ((o[k] = String(h[k]).slice(0, 200)), o) : o), {});
http.createServer((req, res) => {
  console.log("REQ " + JSON.stringify({ t: new Date().toISOString(), m: req.method, u: req.url.slice(0, 300), h: pick(req.headers) }));
  if (req.url.startsWith("/b")) { res.writeHead(204); return res.end(); }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html><title>node-demo</title><h1>node-demo ok</h1><p id="s">server: ${os.userInfo().username} ${os.hostname()}</p><p id="j">js: not run</p><script>
var d = document.getElementById("j");
d.textContent = "js: ran, ua=" + navigator.userAgent + ", size=" + innerWidth + "x" + innerHeight + ", lang=" + navigator.language;
new Image().src = "/b?js=1&w=" + innerWidth + "&h=" + innerHeight + "&wd=" + (navigator.webdriver ? 1 : 0);
</script>`);
}).listen(port);
