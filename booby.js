const fs = require("fs");
const { browserSync } = require("vibium");

// ブラウザを起動
const vibe = browserSync.launch();

// TOPページのスクショを撮影
vibe.go("https://booby-ashy.vercel.app/");
console.log("Loaded booby");
const png = vibe.screenshot();
fs.writeFileSync("toppage.png", png);
console.log("Saved toppage.png");

// 詳細ページへ移動してスクショを撮影
try {
    const link = vibe.find("a.text-indigo-500");
    const href = link.getAttribute("href");

    if (href) {
        console.log("Navigating to:", href);
        vibe.go(href);
        const detailPng = vibe.screenshot();
        fs.writeFileSync("detail.png", detailPng);
        console.log("Saved detail.png");
    } else {
        console.log("Link href not found");
    }
} catch (e) {
    console.log("Link not found:", e.message);
}

// 検索機能のテスト
console.log("Return to top page");
vibe.go("https://booby-ashy.vercel.app/");
// 入力欄が準備できるまで待つ
vibe.find("#searchbutton");
vibe.evaluate(`
  document.querySelector('select[name="language"]').value = 'kotlin';
  document.querySelector('select[name="sort"]').value = 'forks';
`);
console.log("Selected Kotlin and Forks");
vibe.find("#searchbutton").click();
console.log("Clicked search button");
// 検索結果が表示されるまで待つ
const startTime = Date.now();
while (Date.now() - startTime < 10000) {
    try {
        const url = vibe.evaluate("window.location.href");
        if (url.includes("language=kotlin")) {
            break;
        }
    } catch (e) {}
}
const searchPng = vibe.screenshot();
fs.writeFileSync("search_result.png", searchPng);
console.log("Saved search_result.png");

// ブラウザを閉じる
vibe.quit();
console.log("Done!");
