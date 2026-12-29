# Thiệp Cưới Online — Đăng Dương & Huyền Trang (14.02.2027)

Thiệp cưới viết bằng **HTML + CSS + JS thuần**, tối ưu hiển thị điện thoại, hỗ trợ cá nhân hóa tên khách mời theo link và mã QR VietinBank tự động.

## 1. Cấu trúc thư mục
- `index.html` — Trang thiệp cưới chính
- `config.js` — **File cấu hình trung tâm** (sửa tên bố mẹ, địa chỉ, link Google Maps, STK, danh sách ảnh ở đây)
- `style.css` & `script.js` — Giao diện và hiệu ứng tương tác
- `tao-link.html` — Công cụ tạo nhanh link mời cá nhân hóa & tin nhắn Zalo cho từng khách
- `_redirects` — Hỗ trợ đường dẫn đẹp `/em-thu-trang` khi đưa lên Cloudflare Pages / Netlify
- `images/` — Thư mục chứa ảnh cưới của hai bạn (tạo thư mục này và chép ảnh vào)
- `audio/music.mp3` — (Tùy chọn) Nhạc nền MP3 của hai bạn

## 2. Cách thay ảnh cưới từ Google Drive
Tạo thư mục `images/` ngay cạnh `index.html`, rồi tải ảnh cưới của **Đăng Dương & Huyền Trang** từ Google Drive về đặt tên như sau (hoặc sửa đường dẫn trong `config.js`):
- `images/hero.jpg` — Ảnh bìa chính & ảnh trong phong bì
- `images/groom.jpg` — Ảnh chú rể Đăng Dương
- `images/bride.jpg` — Ảnh cô dâu Huyền Trang
- `images/family.jpg` — Ảnh phía trên mục Nhà Trai / Nhà Gái
- `images/story-1.jpg` đến `images/story-4.jpg` — 4 ảnh Chuyện tình yêu
- `images/album-1.jpg` đến `images/album-9.jpg` — Ảnh Album cưới (có thể thêm nhiều hơn trong `config.js`)
- `images/footer.jpg` — Ảnh nền lời cảm ơn cuối trang

## 3. Cách gửi link riêng cho từng khách mời
Mở `tao-link.html` trên trình duyệt, gõ danh sách tên khách (mỗi người 1 dòng) rồi bấm **Tạo danh sách link mời**.
- Link có dạng: `https://ten-web-cua-ban/?to=Em+Thu+Trang`
- Khi khách mở ra, tên khách sẽ tự động hiện ở **phong bì**, **lời kính mời**, **ô RSVP**, và **ô Sổ lưu bút**.

## 4. Cách đưa lên web miễn phí trong 30 giây
- **Cloudflare Pages / Netlify Drop:** Kéo thả nguyên thư mục chứa các file này vào trình duyệt là có link dùng ngay.
- **GitHub Pages:** Đẩy các file lên 1 repository GitHub → vào *Settings → Pages* → chọn branch `main` → Save.

## 5. (Tùy chọn) Lưu RSVP & Lời chúc thật về Google Sheets
Mặc định form lưu trên trình duyệt (`localStorage`). Nếu muốn nhận xác nhận & lời chúc từ tất cả khách về Google Sheets:
1. Tạo 1 Google Sheet mới với 2 tab: `RSVP` và `Wishes`.
2. Vào **Tiện ích mở rộng → Apps Script**, dán đoạn code dưới đây rồi bấm **Triển khai (Deploy) → Ứng dụng web (Web App)** (quyền truy cập: *Bất kỳ ai / Anyone*):
```javascript
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = JSON.parse(e.postData.contents);
  if (data.type === "rsvp") {
    ss.getSheetByName("RSVP").appendRow([new Date(), data.name, data.status, data.guests, data.side]);
  } else {
    ss.getSheetByName("Wishes").appendRow([new Date(), data.name, data.message]);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
function doGet() {
  var rows = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Wishes").getDataRange().getValues().slice(1).reverse();
  var wishes = rows.map(function(r) {
    return { time: Utilities.formatDate(new Date(r[0]), "GMT+7", "dd/MM/yyyy"), name: r[1], message: r[2] };
  });
  return ContentService.createTextOutput(JSON.stringify(wishes)).setMimeType(ContentService.MimeType.JSON);
}
```
3. Copy URL Web App vừa triển khai dán vào dòng `googleSheetWebhookUrl` trong `config.js`.
