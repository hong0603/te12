const fs = require("fs");
const { getTrends } = require("./trends");

function makeHTML(title) {
  return `
<html>
<head><title>${title}</title></head>
<body>

<h1>${title}</h1>

<p>${title} 관련 최신 트렌드 분석입니다.</p>

<h3>📊 요약</h3>
<p>현재 검색량이 증가하고 있는 키워드입니다.</p>

<h3>🔎 검색</h3>
<a href="https://www.google.com/search?q=${encodeURIComponent(title)}">
  👉 더 알아보기
</a>

</body>
</html>
`;
}

async function run() {
  const trends = await getTrends();

  if (!fs.existsSync("posts")) {
    fs.mkdirSync("posts");
  }

  trends.forEach((t, i) => {
    fs.writeFileSync(`posts/post${i}.html`, makeHTML(t));
  });

  console.log("✔ 안전 생성 완료");
}

run();