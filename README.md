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

## Quy ước ánh xạ ảnh & audio thuyết minh (`assets/pages/` và `assets/audio/`)

Toàn bộ 56 ảnh gốc trong `SÁCH ẢNH/` đã được chuyển sang JPG tối ưu tại `assets/pages/`. Các file âm thanh MP3 cho **18 trang nội dung đầu tiên** (từ `audio-20261229T072904Z-1-001/audio/`) đã được chép chuẩn hóa vào `assets/audio/` (~27.14 MB, **15 file MP3**):

| Trang web (`?page=`) | Ảnh (`assets/pages/`) | Audio (`assets/audio/`) | Nguồn audio gốc | Nội dung |
|---|---|---|---|---|
| `?page=1` | `page-01.jpg` | — | — | Trang bìa: Biên niên hình ảnh kỷ niệm 75 năm |
| `?page=2` | `page-02.jpg` | — | — | Lời mở đầu |
| `?page=3` | `page-03.jpg` | — | — | Chương 1: Cội nguồn lịch sử |
| `?page=4` | `page-04.jpg` | `page-04.mp3` | `1.mp3` | Trang sách số 1: Cách mạng Tháng Tám thành công năm 1945 |
| `?page=5` | `page-05.jpg` | `page-05.mp3` | `2.mp3` | Trang sách số 2: Những tổ chức đầu tiên đặt nền móng cho lực lượng CAND |
| `?page=6` | `page-06.jpg` | `page-06.mp3` | `3&4.mp3` | Trang sách số 3: Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng |
| `?page=7` | `page-07.jpg` | `page-06.mp3` *(dùng chung)* | `3&4.mp3` | Trang sách số 4: Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng (tiếp) |
| `?page=8` | `page-08.jpg` | `page-08.mp3` | `5.mp3` | Trang sách số 5: Bối cảnh và yêu cầu thành lập lực lượng Chấp pháp |
| `?page=9` | `page-09.jpg` | `page-09.mp3` | `6.mp3` | Trang sách số 6: Dấu mốc hình thành Văn phòng CQCSĐT (31/12/1951) |
| `?page=10` | `page-10.jpg` | `page-10.mp3` | `7.mp3` | Trang sách số 7: Những hoạt động đầu tiên của lực lượng Chấp pháp |
| `?page=11` | `page-11.jpg` | `page-11.mp3` | `8&9.mp3` | Trang sách số 8: Những chiến công ngày đầu thành lập |
| `?page=12` | `page-12.jpg` | `page-11.mp3` *(dùng chung)* | `8&9.mp3` | Trang sách số 9: Những đóng góp trong chiến thắng Điện Biên Phủ |
| `?page=13` | `page-13.jpg` | — | — | Chương 2: Những chặng đường xây dựng và trưởng thành |
| `?page=14` | `page-14.jpg` | `page-14.mp3` | `10.mp3` | Trang sách số 10: Bối cảnh đất nước sau Hiệp định Giơ-ne-vơ năm 1954 |
| `?page=15` | `page-15.jpg` | `page-15.mp3` | `11.mp3` | Trang sách số 11: Triển khai nghiệp vụ sau kháng chiến |
| `?page=16` | `page-16.jpg` | `page-16.mp3` | `12.mp3` | Trang sách số 12: Chuyên án tiễu phỉ |
| `?page=17` | `page-17.jpg` | `page-17.mp3` | `13.mp3` | Trang sách số 13: Thành lập Cục Chấp pháp |
| `?page=18` | `page-18.jpg` | `page-18.mp3` | `14&15.mp3` | Trang sách số 14: Đóng góp trong kháng chiến chống Mỹ |
| `?page=19` | `page-19.jpg` | `page-18.mp3` *(dùng chung)* | `14&15.mp3` | Trang sách số 15: Đóng góp trong kháng chiến chống Mỹ (tiếp) |
| `?page=20` | `page-20.jpg` | `page-20.mp3` | `16.mp3` | Trang sách số 16: Hiệp định Paris 1973 – Bước ngoặt tiến tới hòa bình |
| `?page=21` | `page-21.jpg` | `page-21.mp3` | `17.mp3` | Trang sách số 17: Công tác sau ngày thống nhất |
| `?page=22` | `page-22.jpg` | `page-22.mp3` | `18.mp3` | Trang sách số 18: Hoàn thiện cơ sở pháp lý – Kiện toàn bộ máy |
| `?page=54..55` | `page-54..55.jpg` | — | — | Trang sách số 47..48: Tiếp bước tương lai |
| `?page=56` | `page-56.jpg` | — | — | Trang bìa sau: 75 năm vì sự thật và công lý |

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
