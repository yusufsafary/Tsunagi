// TSUNAGI live board. Reads phase1Sold() from the sale contract.
const CONFIG = { sale: "0xe952C2104BfeafC6AB670B49682db18f561AF32b", token: "0x19c41EA31AEc0F9576Fe937652f8fC1A4755517D", chainId: 56 };
const RPCS = ["https://bsc-dataseed.binance.org", "https://bsc-dataseed1.defibit.io", "https://bsc.publicnode.com"];

function fmt(n) { return n.toLocaleString("en-US"); }

async function rpcCall(to, data) {
  const body = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to, data }, "latest"] });
  const tries = RPCS.map(u => fetch(u, { method: "POST", headers: { "content-type": "application/json" }, body, signal: AbortSignal.timeout(6000) })
    .then(r => r.json()).then(j => { if (!j.result) throw new Error("bad"); return j.result; }));
  return Promise.any(tries);
}

async function refresh() {
  const el = id => document.getElementById(id);
  if (!CONFIG.sale) {
    if (el("b-mints")) el("b-mints").textContent = "0 / " + fmt(8000);
    if (el("b-raised")) el("b-raised").textContent = "0 BNB";
    if (el("b-left")) el("b-left").textContent = fmt(8000);
    if (el("b-bar")) el("b-bar").style.width = "0%";
    return;
  }
  try {
    // phase1Sold()
    const mintsHex = await rpcCall(CONFIG.sale, "0xe694ebda");
    const mints = Number(BigInt(mintsHex));
    if (el("b-mints")) el("b-mints").textContent = fmt(mints) + " / " + fmt(8000);
    if (el("b-raised")) el("b-raised").textContent = (mints * 0.002).toFixed(3).replace(/0+$/, "").replace(/\.$/, ".0") + " BNB";
    if (el("b-left")) el("b-left").textContent = fmt(Math.max(0, 8000 - mints));
    if (el("b-bar")) el("b-bar").style.width = Math.min(100, mints / 80) + "%";
  } catch (e) { /* keep last shown values */ }
}
refresh();
setInterval(refresh, 30000);
