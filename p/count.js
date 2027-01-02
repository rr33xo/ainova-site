// Lead preview open counter. Sends the same anonymous count as the rest of ainova.to: this page's path, phone or
// computer, where the visitor came from, and whether this browser already opened a page today. No names, numbers or
// anything typed. Bots, automated browsers and the owner's devices (opened once with ?me=1 on ainova.to) are skipped.
(() => {
  try {
    if (navigator.webdriver || /bot|crawl|spider|preview|lighthouse/i.test(navigator.userAgent)) return;
    if (localStorage.getItem("vfmnova-owner") === "yes") return;
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
    const first = localStorage.getItem("vfmnova-seen") === today ? "no" : "yes";
    localStorage.setItem("vfmnova-seen", today);
    let from = "";
    try { if (document.referrer) from = new URL(document.referrer).hostname; } catch {}
    if (from === location.hostname) from = "";
    fetch("https://script.google.com/macros/s/AKfycbz2uYeT74IwMLoOMVEetmizFSldE6y-jfiuzdmMKh6B4aaxl8losOblW8wt8281hQ_S/exec", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": "page-view", page: location.pathname.replace(/index\.html$/, ""), device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Phone" : "Computer", first, from: from || "lead-text" }).toString(),
      keepalive: true,
    }).catch(() => {});
  } catch {}
})();
