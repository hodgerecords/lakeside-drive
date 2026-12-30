// Lakeside Drive public play counter. Totals are for tracks 1-8, in box order.
const START = [1, 0, 0, 0, 0, 1, 0, 0];   // plays recorded before the public counter

function doGet(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const store = PropertiesService.getScriptProperties();
    const counts = JSON.parse(store.getProperty('counts') || 'null') || START.slice();
    const add = String((e && e.parameter.add) || '').split(',');
    for (let i = 0; i < 8; i++) {
      counts[i] += Math.min(20, Math.max(0, parseInt(add[i], 10) || 0));
    }
    store.setProperty('counts', JSON.stringify(counts));
    // totals stay private: the website only gets zeros back.
    // See the real numbers in Project Settings > Script Properties > counts.
    return ContentService.createTextOutput(JSON.stringify({ counts: [0, 0, 0, 0, 0, 0, 0, 0] }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
