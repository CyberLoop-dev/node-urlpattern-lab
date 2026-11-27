const $ = (id) => document.getElementById(id);
const pattern = $("pattern"), url = $("url"), output = $("output"), status = $("status");
$("support").textContent = "URLPattern support: " + (typeof URLPattern === "function" ? "available" : "not available in this browser");
function run() {
  if (typeof URLPattern !== "function") {
    status.textContent = "This browser does not implement URLPattern. Try a recent Chromium-based browser.";
    return;
  }
  try {
    const compiled = new URLPattern(pattern.value);
    const result = compiled.exec(url.value);
    if (!result) {
      status.textContent = "No match";
      output.textContent = JSON.stringify({matches:false}, null, 2);
      return;
    }
    status.textContent = "Matched";
    output.textContent = JSON.stringify({
      matches:true,
      inputs:result.inputs,
      protocol:result.protocol,
      username:result.username,
      hostname:result.hostname,
      port:result.port,
      pathname:result.pathname,
      search:result.search,
      hash:result.hash
    }, null, 2);
  } catch (error) {
    status.textContent = "Pattern or URL error";
    output.textContent = String(error);
  }
}
$("match").addEventListener("click", run);
$("sample").addEventListener("click", () => {
  pattern.value = "https://:sub.example.com/products/:id(\\d+)";
  url.value = "https://shop.example.com/products/42";
  run();
});
run();
