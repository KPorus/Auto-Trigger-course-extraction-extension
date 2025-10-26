// Run crawl every 30 minutes
chrome.alarms.create("crawlAlarm", { periodInMinutes: 30 });

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "crawlAlarm") {
    console.log("Triggering crawl...");
    // const result = await fetch("http://localhost:4000/trigger-crawl", { method: "POST" });
    const result = await fetch("https://auto-trigger-backend.vercel.app/trigger-crawl", { method: "POST" });
    console.log(result);
  }
});
