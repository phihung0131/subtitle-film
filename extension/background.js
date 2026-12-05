// Chạy ở service worker để việc tải không bị ngắt khi popup đóng.
const setStatus = (status) => chrome.storage.local.set({ status });

// Hàm này được tiêm vào trang, nên không được dùng biến bên ngoài.
async function collectSubtitles(autoScroll) {
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const data = new Map();

  const collect = () => {
    document.querySelectorAll('.tcs-row').forEach((row) => {
      const idx = Number(row.dataset.idx);
      const src = clean(row.querySelector('.tcs-src')?.textContent);
      const tr = clean(row.querySelector('.tcs-tr-result')?.textContent);
      if (src || tr) data.set(idx, { idx, src, tr });
    });
  };

  collect();

  if (autoScroll) {
    // Tìm khung cuộn chứa danh sách
    let box = document.querySelector('.tcs-rows') || document.querySelector('.tcs-list');
    while (box && box.scrollHeight <= box.clientHeight + 5) box = box.parentElement;
    if (box) {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const startTop = box.scrollTop;
      box.scrollTop = 0;
      await sleep(300);
      let last = -1;
      while (box.scrollTop !== last) {
        collect();
        last = box.scrollTop;
        box.scrollTop += box.clientHeight * 0.8;
        await sleep(250);
      }
      collect();
      box.scrollTop = startTop;
    }
  }

  return [...data.values()].sort((a, b) => a.idx - b.idx);
}

async function run({ tabId, name, scroll, saveAs }) {
  await setStatus('Đang lấy phụ đề, đừng đổi trang...');
  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId },
    func: collectSubtitles,
    args: [scroll],
  });
  if (!result?.length) return setStatus('Không tìm thấy dòng phụ đề nào trên trang này.');
  const url = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(result, null, 2));
  await chrome.downloads.download({ url, filename: name, saveAs });
  await setStatus(`Đã lấy ${result.length} dòng vào ${name}`);
}

chrome.runtime.onMessage.addListener((msg) => {
  run(msg).catch((e) => setStatus('Lỗi: ' + e.message));
});
