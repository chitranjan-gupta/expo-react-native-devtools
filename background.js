chrome.webRequest.onHeadersReceived.addListener(
  function(details) {
    details.responseHeaders.push({
      name: 'Access-Control-Allow-Origin',
      value: '*'
    });
    return { responseHeaders: details.responseHeaders };
  },
  { urls: ["*://*/*"] },
  ['responseHeaders']
);

async function registerMetroOriginRewriteRule() {
  try {
    await chrome.declarativeNetRequest.updateSessionRules({
      removeRuleIds: [1001],
      addRules: [
        {
          id: 1001,
          priority: 1,
          action: {
            type: "modifyHeaders",
            requestHeaders: [
              {
                header: "Origin",
                operation: "set",
                value: "http://127.0.0.1:8081"
              }
            ]
          },
          condition: {
            urlFilter: "/inspector/",
            requestDomains: ["exp.direct", "ngrok.io", "ngrok-free.app", "ngrok.app"],
            resourceTypes: ["websocket", "xmlhttprequest", "main_frame", "sub_frame"]
          }
        }
      ]
    });
  } catch (err) {
    console.error("Failed to register Metro Origin rewrite rule:", err);
  }
}

chrome.runtime.onInstalled.addListener(() => {
  registerMetroOriginRewriteRule();
  chrome.runtime.setUninstallURL("https://forms.gle/ts9mj3hebgWhk3Wx8");
});
chrome.runtime.onStartup.addListener(registerMetroOriginRewriteRule);
registerMetroOriginRewriteRule();
