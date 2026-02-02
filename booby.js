const fs = require("fs");
const { browserSync } = require("vibium");

const vibe = browserSync.launch();

vibe.go("https://booby-ashy.vercel.app/");
console.log("Loaded booby");

// Take a screenshot
const png = vibe.screenshot();
fs.writeFileSync("toppage.png", png);
console.log("Saved toppage.png");

// Find First "show detail" link (using its class) and navigate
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

// search and screen shot
console.log("Return to top page");
vibe.go("https://booby-ashy.vercel.app/");

// Ensure inputs are ready
vibe.find("#searchbutton");

vibe.evaluate(`
  document.querySelector('select[name="language"]').value = 'kotlin';
  document.querySelector('select[name="sort"]').value = 'forks';
`);
console.log("Selected Kotlin and Forks");

vibe.find("#searchbutton").click();
console.log("Clicked search button");

// Wait for navigation
const startTime = Date.now();
while (Date.now() - startTime < 10000) {
  try {
    const url = vibe.evaluate("window.location.href");
    if (url.includes("language=kotlin")) {
      break;
    }
  } catch (e) {
    // Context might be lost during navigation
  }
}

const searchPng = vibe.screenshot();
fs.writeFileSync("search_result.png", searchPng);
console.log("Saved search_result.png");

// Close the browser
vibe.quit();
console.log("Done!");
