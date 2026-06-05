document
.getElementById(
"viewAnalytics"
)
.addEventListener(
"click",
() => {

chrome.tabs.create({

url:
"dashboard.html"

});

});