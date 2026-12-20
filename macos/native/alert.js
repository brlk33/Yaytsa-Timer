
window.alertApi = {
  act: a => window.webkit.messageHandlers.host.postMessage(JSON.stringify({ cmd: 'act', args: [a] })),
  ready: () => window.webkit.messageHandlers.host.postMessage(JSON.stringify({ cmd: 'ready', args: [] })),
};
