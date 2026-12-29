# Triển lãm Sách ảnh Tương tác — 75 Năm Ngày Truyền Thống Văn Phòng Cơ Quan Cảnh Sát Điều Tra

Website triển lãm sách ảnh tương tác gồm **56 trang**, thiết kế trang trọng theo phong cách bảo tàng lịch sử, tối ưu cho cả máy tính và điện thoại khi quét mã QR in trên từng trang sách giấy.

## Cấu trúc thư mục

```text
thuyet-minh-sach-anh/
├── index.html          # Giao diện chính của website triển lãm 56 trang
├── styles.css          # Hệ thống màu bảo tàng, hiệu ứng sóng âm, seek bar & responsive
├── app.js              # Logic điều hướng 56 trang, Audio MP3, TTS dự phòng, Mục lục, Lightbox, Nhạc nền
├── data/
│   └── pages.js        # Dữ liệu cấu trúc chuẩn cho 56 trang (pagesData: pageNumber 1 -> 56)
├── assets/
│   ├── pages/          # 56 ảnh toàn trang đã tối ưu JPG (page-01.jpg ... page-56.jpg)
│   └── audio/          # Thư mục chứa file thuyết minh MP3 riêng (page-01.mp3 ... page-56.mp3)
├── SÁCH ẢNH/           # Thư mục ảnh gốc PNG (giữ nguyên không chỉnh sửa)
└── README.md           # Tài liệu hướng dẫn sử dụng
```

## Quy ước ánh xạ ảnh từ `SÁCH ẢNH/` sang `assets/pages/`

Toàn bộ 56 ảnh gốc trong `SÁCH ẢNH/` đã được chuyển sang định dạng JPG tối ưu (tải nhanh trên điện thoại khi quét mã QR) tại `assets/pages/`:

| Trang web (`?page=`) | File ảnh trong `assets/pages/` | Ảnh gốc `SÁCH ẢNH/` | Nội dung |
|---|---|---|---|
| `?page=1` | `page-01.jpg` | `1.png` | Trang bìa: Biên niên hình ảnh kỷ niệm 75 năm |
| `?page=2` | `page-02.jpg` | `2.png` | Lời mở đầu |
| `?page=3` | `page-03.jpg` | `3.png` | Chương 1: Cội nguồn lịch sử |
| `?page=4` | `page-04.jpg` | `4.png` | Trang sách số 1 (có QR): Cách mạng Tháng 8 thành công năm 1945 |
| `?page=5` | `page-05.jpg` | `5.png` | Trang sách số 2 (có QR): Những tổ chức đầu tiên đặt nền móng cho lực lượng CAND |
| `?page=6` | `page-06.jpg` | `6.png` | Trang sách số 3 (có QR): Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng |
| ... | ... | ... | ... |
| `?page=54` | `page-54.jpg` | `54.png` | Trang sách số 47: Tiếp bước tương lai |
| `?page=55` | `page-55.jpg` | `55.png` | Trang sách số 48: Tiếp bước tương lai |
| `?page=56` | `page-56.jpg` | `56.png` | Trang bìa sau: 75 năm vì sự thật và công lý |

## Hướng dẫn thêm file Audio thuyết minh MP3

1. Chép các file ghi âm thuyết minh vào thư mục `assets/audio/`.
2. Đặt tên file đúng chuẩn 2 chữ số:
   - `page-01.mp3`, `page-02.mp3`, ..., `page-09.mp3`, `page-10.mp3`, ..., `page-56.mp3`.
3. Khi trang chưa có file `.mp3`, website sẽ tự động hiển thị thông báo thân thiện và cung cấp nút **Đọc bằng giọng AI trình duyệt (dự phòng)** dựa trên `transcript`.

## Hướng dẫn chỉnh sửa nội dung từng trang

Mở file [`data/pages.js`](./data/pages.js) và cập nhật trong `customPages` (hoặc trực tiếp trong `pagesData`):
- `badge`: Nhãn ngắn hiển thị phía trên tiêu đề (VD: `"Trang sách số 1"`).
- `title`: Tiêu đề chính của trang.
- `subtitle`: Mô tả ngắn dưới tiêu đề.
- `transcript`: Kịch bản thuyết minh chi tiết (ngăn cách giữa các đoạn bằng `\n\n`).

## Tạo mã QR Deep-link cho từng trang

Website hỗ trợ tham số URL `?page=N` (từ `1` đến `56`):
- Ví dụ khi đăng lên web tại `https://ten-mien-cua-ban/`:
  - Trang 4 (Trang sách số 1): `https://ten-mien-cua-ban/index.html?page=4`
  - Trang 5 (Trang sách số 2): `https://ten-mien-cua-ban/index.html?page=5`
- Bạn có thể bấm nút **Link QR** ngay góc trên khung ảnh để sao chép nhanh URL của trang đang xem.

## Phím tắt & Thao tác trên điện thoại

- **← / →**: Chuyển Trang trước / Trang sau.
- **Space**: Phát / Tạm dừng thuyết minh.
- **Esc**: Đóng Mục lục hoặc Lightbox phóng to.
- **Vuốt trái / phải** trên ảnh (điện thoại): Chuyển trang mượt mà.
- **Nhấn vào ảnh**: Phóng to toàn màn hình (Lightbox).
