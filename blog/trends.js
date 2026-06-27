const https = require("https");

function getTrends() {
  return new Promise((resolve) => {

    const url = "https://trends.google.com/trends/trendingsearches/daily/rss?geo=KR";

    https.get(url, (res) => {
      let data = "";

      res.on("data", chunk => data += chunk);

      res.on("end", () => {
        const matches = [...data.matchAll(/<title>(.*?)<\/title>/g)];

        const trends = matches
          .map(m => m[1])
          .filter(t => t && !t.includes("Daily"))
          .slice(0, 10);

        resolve(trends.length ? trends : ["AI 트렌드", "부업", "투자"]);
      });

    }).on("error", () => {
      resolve(["AI 트렌드", "부업", "투자"]);
    });
  });
}

module.exports = { getTrends };