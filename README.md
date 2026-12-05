# subtitle-film

Xem phụ đề song ngữ để học tiếng Anh.

## Web

Mở `index.html` hoặc bản GitHub Pages, rồi bấm **Mở file JSON** (hoặc kéo thả).

- Chọn lại các file đã mở ngay trên web (lưu trong trình duyệt).
- Tìm kiếm, ẩn tiếng Anh / tiếng Việt (bấm vào câu để hiện).
- Nghe phát âm, đánh dấu ★ câu cần ôn.

Định dạng file:

```json
[{ "idx": 1, "src": "Hello.", "tr": "Xin chào." }]
```

## Thêm phim vào web

Chép file JSON vào `data/`, thêm tên file vào `data/index.json`, rồi commit và push.

## Extension (Chrome / Edge)

1. Mở `chrome://extensions`, bật **Developer mode**.
2. Bấm **Load unpacked**, chọn thư mục `extension`.
3. Mở trang có danh sách phụ đề, bấm icon extension rồi **Tải phụ đề**.

Giữ tùy chọn **Hỏi nơi lưu** để chọn thư mục lưu file.
