let currentTab = "";
let startTime = Date.now();

const productive = [
    "leetcode.com",
    "github.com",
    "stackoverflow.com",
    "chatgpt.com",
    "geeksforgeeks.org",
    "w3schools.com"
];

chrome.tabs.onActivated.addListener(async () => {

    const tabs = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    if (!tabs[0] || !tabs[0].url) return;

    const newSite =
        new URL(tabs[0].url).hostname;

    const endTime = Date.now();

    const timeSpent =
        endTime - startTime;

    chrome.storage.local.get(
        ["sites"],
        (data) => {

            let sites =
                data.sites || {};

            if (currentTab) {

                const category =
                    productive.includes(currentTab)
                    ? "Productive"
                    : "Unproductive";

                if (!sites[currentTab]) {

                    sites[currentTab] = {
                        time: 0,
                        category: category
                    };
                }

                sites[currentTab].time +=
                    timeSpent;
            }

            chrome.storage.local.set({
                sites
            });
        }
    );

    currentTab = newSite;

    startTime = Date.now();
});