import { setTimeout as sleep } from "node:timers/promises";
import { writeFile } from "node:fs/promises";

const port = 9333;
const outDir = new URL(".", import.meta.url).pathname;

let id = 0;
function rpc(ws, method, params = {}) {
  const msgId = ++id;
  return new Promise((resolve, reject) => {
    const onMsg = (event) => {
      const data = JSON.parse(event.data);
      if (data.id !== msgId) return;
      ws.removeEventListener("message", onMsg);
      if (data.error) reject(new Error(JSON.stringify(data.error)));
      else resolve(data.result);
    };
    ws.addEventListener("message", onMsg);
    ws.send(JSON.stringify({ id: msgId, method, params }));
  });
}

const ver = await fetch(`http://127.0.0.1:${port}/json/version`).then((r) =>
  r.json(),
);
const browser = new WebSocket(ver.webSocketDebuggerUrl);
await new Promise((resolve) => browser.addEventListener("open", resolve));

const pages = [
  ["home", "http://localhost:3000/"],
  ["how", "http://localhost:3000/how-it-works"],
  ["inspiration", "http://localhost:3000/inspiration"],
  ["designers", "http://localhost:3000/designer"],
  ["contact", "http://localhost:3000/contact-support"],
  ["login", "http://localhost:3000/auth/login"],
];

async function shoot(name, url, width, height, scrolls) {
  const { targetId } = await rpc(browser, "Target.createTarget", { url: "about:blank" });
  const { webSocketDebuggerUrl } = (
    await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json())
  ).find((t) => t.id === targetId);
  const ws = new WebSocket(webSocketDebuggerUrl);
  await new Promise((resolve) => ws.addEventListener("open", resolve));
  await rpc(ws, "Page.enable");
  await rpc(ws, "Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 500,
  });
  await rpc(ws, "Page.navigate", { url });
  await sleep(2500);
  for (const y of scrolls) {
    await rpc(ws, "Runtime.evaluate", {
      expression: `window.scrollTo(0, ${y})`,
    });
    await sleep(400);
    const { data } = await rpc(ws, "Page.captureScreenshot", { format: "png" });
    const file = `${outDir}${name}-${width}-${y}.png`;
    await writeFile(file, Buffer.from(data, "base64"));
    console.log("wrote", file);
  }
  ws.close();
  await rpc(browser, "Target.closeTarget", { targetId });
}

try {
  for (const [name, url] of pages) {
    await shoot(name, url, 1440, 900, [0]);
  }
  await shoot("home", "http://localhost:3000/", 1440, 900, [900, 1800, 2800, 3800]);
  await shoot("home", "http://localhost:3000/", 390, 844, [0, 900, 1800]);
  await shoot("login", "http://localhost:3000/auth/login", 390, 844, [0]);
} finally {
  browser.close();
}
